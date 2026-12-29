/**
 * useReviewFeed - 리뷰 탭에 필요한 데이터(리뷰 목록, 학교 인증 여부, 쓰던 후기)
 *
 * @description 아직 API가 없어 임시 데이터를 돌려줍니다. API가 생기면 이 훅 안쪽만 useQuery로 바꾸면 됩니다.
 * 미인증 사용자에게는 서버가 본문을 내려주지 않아야 합니다. (화면의 블러는 보안 수단이 아닙니다)
 *
 * 화면 상태 확인용: 아래 MOCK_USER 값을 바꿉니다.
 * - isSchoolVerified: false → 학교 인증 유도 (SCR 01)
 * - remainingDraftSteps: 3 → 이어 쓰기 배너 (SCR 04)
 *
 * @example
 * const { reviews, isSchoolVerified, remainingDraftSteps } = useReviewFeed();
 */
import type { ReviewCardProps } from '@/features/review/components/ReviewCard';

export type Review = { id: string } & Pick<
  ReviewCardProps,
  | 'rating'
  | 'verifiedLabel'
  | 'time'
  | 'address'
  | 'title'
  | 'description'
  | 'photoUrls'
  | 'viewCount'
  | 'likeCount'
>;

type ReviewFeed = {
  reviews: Review[];
  isSchoolVerified: boolean;
  /** 쓰던 후기의 남은 단계 수. 쓰던 후기가 없으면 null */
  remainingDraftSteps: number | null;
};

const MOCK_USER: Pick<ReviewFeed, 'isSchoolVerified' | 'remainingDraftSteps'> = {
  isSchoolVerified: true,
  remainingDraftSteps: null,
};

/** 회색 1×1 PNG. 실제 사진 대신 자리만 보여줍니다. */
const MOCK_PHOTO_URL =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mPcv3//fwAHAgMhVj0BtQAAAABJRU5ErkJggg==';

const MOCK_REVIEWS: Review[] = [
  {
    id: 'review-1',
    rating: 'good',
    verifiedLabel: '학교인증 완료',
    time: '1시간 전',
    address: '진주시 진주대로 501',
    title: '“채광이 정말 좋은 남향 원룸”',
    description:
      '방음이 잘 되고 벌레가 없어서 1년 동안 정말 편하게 살았어요. 특히 남향이라 겨울에도 따뜻하고 햇살이 잘 들어와요.',
    viewCount: 120,
    likeCount: 5,
  },
  {
    id: 'review-2',
    rating: 'good',
    verifiedLabel: '학교인증 완료',
    time: '1시간 전',
    address: '진주시 칠암동 123',
    title: '“조용하고 깨끗한 신축 원룸”',
    description:
      '신축이라 시설이 깨끗하고 관리인분이 수리를 바로 바로 해줘요. 다만 주차공간은 부족한 편이예요.',
    photoUrls: [MOCK_PHOTO_URL, MOCK_PHOTO_URL, MOCK_PHOTO_URL, MOCK_PHOTO_URL],
    viewCount: 120,
    likeCount: 5,
  },
  {
    id: 'review-3',
    rating: 'neutral',
    verifiedLabel: '학교인증 완료',
    time: '3시간 전',
    address: '진주시 가좌동 456',
    title: '“학교는 가깝지만 조금 좁아요”',
    description: '정문까지 걸어서 5분이라 편해요. 대신 방이 좁아서 짐이 많으면 불편할 수 있어요.',
    viewCount: 64,
    likeCount: 0,
  },
];

export const useReviewFeed = (): ReviewFeed => ({ reviews: MOCK_REVIEWS, ...MOCK_USER });
