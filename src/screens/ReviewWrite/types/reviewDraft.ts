/**
 * 기본 후기(화면정의서 WRT-02)에서 단계마다 모으는 값
 *
 * @description 선택지 문구가 곧 저장 값입니다. API가 정해지면 서버 값으로 바꾸는 곳은 이 파일 한 곳입니다.
 */
import type { OxValue } from '@/features/review/components/OxQuestionRow';
import type { PriceByRentType, RentType } from '@/screens/ReviewWrite/types/price';
import type { RatingType } from '@/shared/components/rating';

export const ROOM_TYPES = ['원룸', '투룸', '오피스텔', '기타'] as const;
export const FLOORS = ['반지하', '저층(1~2층)', '중층(3~6층)', '고층(7층 이상)', '옥탑'] as const;
export const ROOM_SIZES = ['5평 이하', '6~7평', '8~9평', '10평 이상', '잘 모르겠어요'] as const;
export const LIVING_PERIODS = ['현재 거주 중', '1년 이내', '1~2년 전', '2년 초과'] as const;

/** 살아보니 단계의 15개 항목. 묶음 제목과 항목 이름 (Figma 리뷰작성_A_05) */
export const EXPERIENCE_GROUPS = [
  {
    title: '집 내부',
    items: ['방음', '곰팡이', '냉난방', '채광', '통풍', '배수·수압', '인터넷', '건물 상태'],
  },
  { title: '편의시설과 관리', items: ['관리', '쓰레기 처리', '주차'] },
  { title: '위치/주변환경', items: ['학교', '교통', '치안', '동네 소음'] },
] as const;

/** 살아보니 단계에서 「다음」을 켜는 최소 선택 수 */
export const MIN_EXPERIENCE_ANSWERS = 3;

export type RoomType = (typeof ROOM_TYPES)[number];
export type Floor = (typeof FLOORS)[number];
export type RoomSize = (typeof ROOM_SIZES)[number];
export type LivingPeriod = (typeof LIVING_PERIODS)[number];
export type ExperienceItem = (typeof EXPERIENCE_GROUPS)[number]['items'][number];

export type ReviewDraft = {
  roomType?: RoomType;
  floor?: Floor;
  roomSize?: RoomSize;
  /** 금액 단계에서 고른 월세·전세 */
  rentType: RentType;
  /** 사용자가 다이얼이나 직접 입력으로 정한 금액만 들어 있습니다. 시작값(평균)은 넣지 않습니다. */
  prices: Partial<PriceByRentType>;
  livingPeriod?: LivingPeriod;
  /** 고른 항목만 들어 있습니다. */
  experiences: Partial<Record<ExperienceItem, OxValue>>;
  rating?: RatingType;
};
