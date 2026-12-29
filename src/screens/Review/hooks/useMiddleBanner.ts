/**
 * useMiddleBanner - 피드 중간 배너의 단계
 *
 * @description 평가 고르기(rate) → 제출(submit) → 후기 쓰기 유도(write) 순서로 바뀝니다.
 * 쓰던 후기가 있으면 평가 대신 이어 쓰기(resume)를 보여줍니다. 닫으면 bannerType이 null이 됩니다.
 *
 * @param remainingDraftSteps 쓰던 후기의 남은 단계 수. 없으면 null
 * @example
 * const { bannerType, rating, handleChangeRating, handleSubmit, handleClose } = useMiddleBanner(null);
 */
import { useState } from 'react';

import type { FeedBannerType } from '@/features/review/components/FeedBanner';
import type { RatingType } from '@/shared/components/rating';

type MiddleBannerType = Extract<FeedBannerType, 'rate' | 'submit' | 'write' | 'resume'>;

export const useMiddleBanner = (remainingDraftSteps: number | null) => {
  const [rating, setRating] = useState<RatingType | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isClosed, setIsClosed] = useState(false);

  const getBannerType = (): MiddleBannerType | null => {
    if (isClosed) return null;
    if (remainingDraftSteps !== null) return 'resume';
    if (isSubmitted) return 'write';
    return rating ? 'submit' : 'rate';
  };

  return {
    bannerType: getBannerType(),
    rating,
    handleChangeRating: setRating,
    // TODO: 평가 제출 API가 생기면 rating을 함께 보냅니다.
    handleSubmit: () => setIsSubmitted(true),
    handleClose: () => setIsClosed(true),
  };
};
