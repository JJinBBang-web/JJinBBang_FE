/**
 * usePriceAverage - 금액 다이얼의 시작값(평균 금액)을 가져오는 훅
 *
 * @description 빈 칸에서 시작하지 않도록 평균 금액을 다이얼에 먼저 놓습니다. (리뷰 확정 사항 Q3)
 * 1. 같은 동네(동) · 같은 방 유형 평균 (동네 후기가 충분할 때)
 * 2. 지역 기본값 (동네 후기가 부족할 때, 예: 진주 평균)
 * 평균은 다이얼 단위로 반올림합니다. 보증금 100만 원, 월세·관리비 1만 원 단위이고, 월세는 관리비를 뺀 금액입니다.
 *
 * TODO: 1/6 집 단계에서 고른 집과 roomType으로 평균 금액 API를 부릅니다. 지금은 Figma 예시 값을 돌려줍니다.
 *
 * @example
 * const average = usePriceAverage('원룸');
 */
import type { PriceAverage } from '@/screens/ReviewWrite/types/price';
import type { RoomType } from '@/screens/ReviewWrite/types/reviewDraft';

const SAMPLE_AVERAGE: PriceAverage = {
  areaName: '가좌동',
  prices: {
    monthly: { deposit: 300, rent: 33, maintenanceFee: 6 },
    jeonse: { deposit: 12000 },
  },
};

export const usePriceAverage = (_roomType: RoomType | undefined): PriceAverage => SAMPLE_AVERAGE;
