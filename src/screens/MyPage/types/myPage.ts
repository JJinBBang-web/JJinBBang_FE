/**
 * MY 화면에 필요한 데이터 모양 (화면정의서 MY-01)
 *
 * @description API를 연결하면 응답을 이 모양으로 바꿔 화면에 넘깁니다.
 */
import type { MyReviewStatus } from '@/features/profile/components/MyReviewRow';
import type { VerifyChipStatus } from '@/features/profile/components/VerifyChip';
import type { VerifyStatus } from '@/features/verify/components/VerifyStatusBanner';

export type MyProfile = {
  nickname: string;
  /** 앞부분만 보이게 가린 이메일 (예: user123***@kakao.com) */
  maskedEmail: string;
  imageUrl?: string;
  verifyStatus: VerifyChipStatus;
  /** 인증을 마친 학교 이름 (예: 경상국립대). 인증 전에는 비어 있습니다. */
  schoolName?: string;
};

export type MyActivityStats = {
  reviewCount: number;
  likeCount: number;
  viewCount: number;
};

export type MyReview = {
  id: string;
  title: string;
  status: MyReviewStatus;
  date: string;
  viewCount: number;
  likeCount: number;
};

export type MyPageData = {
  profile: MyProfile;
  stats: MyActivityStats;
  /** 보여 줄 학교 인증 진행 안내. 없으면 안내를 숨깁니다. */
  verifyNotice?: { status: VerifyStatus; description: string };
  /** 아직 쓰지 않은 중개사 후기 수. 0이면 안내 줄을 숨깁니다. */
  writableReviewCount: number;
  /** 최근에 쓴 후기 (최대 3개) */
  recentReviews: MyReview[];
};
