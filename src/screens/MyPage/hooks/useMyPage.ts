/**
 * useMyPage - MY 화면에 보여 줄 로그인 여부와 내 정보
 *
 * @description 로그인 여부와 학교 인증 상태는 useSessionStore에서 읽습니다.
 * 내 정보 API가 아직 없어서, 그 밖의 내용(닉네임, 활동 요약, 내가 쓴 찐빵)은 Figma 시안(마이페이지_01)과 같은 샘플입니다.
 * TODO: 내 정보 API(GET /me, GET /me/stats 등)를 연결하면 샘플을 지웁니다.
 *       불러오는 중(스켈레톤)과 실패(「불러오지 못했어요」 + 「다시 시도」) 상태도 그때 넣습니다.
 *
 * @example
 * const { isLoggedIn, data } = useMyPage();
 */
import { useSessionStore } from '@/features/auth/store/useSessionStore';
import type { MyPageData } from '@/screens/MyPage/types/myPage';

const SAMPLE_DATA: MyPageData = {
  profile: {
    nickname: '익명의 찐빵이',
    maskedEmail: 'user123***@kakao.com',
    verifyStatus: 'verified',
    schoolName: '경상국립대',
  },
  stats: { reviewCount: 3, likeCount: 59, viewCount: 407 },
  writableReviewCount: 0,
  recentReviews: [
    {
      id: 'sample-1',
      title: '가좌동 신축 원룸 추천해요',
      status: 'published',
      date: '2024.02.15',
      viewCount: 45,
      likeCount: 2,
    },
    {
      id: 'sample-2',
      title: '학교 근처 오피스텔 후기',
      status: 'reviewing',
      date: '2024.02.15',
      viewCount: 45,
      likeCount: 2,
    },
    {
      id: 'sample-3',
      title: '기숙사 생활 1년 솔직 후기',
      status: 'rejected',
      date: '2024.02.15',
      viewCount: 45,
      likeCount: 2,
    },
  ],
};

export const useMyPage = () => {
  const isLoggedIn = useSessionStore((state) => state.status === 'member');
  const verifyStatus = useSessionStore((state) => state.schoolVerifyStatus);
  const schoolName = useSessionStore((state) => state.schoolName);

  const data: MyPageData = {
    ...SAMPLE_DATA,
    profile: { ...SAMPLE_DATA.profile, verifyStatus, schoolName },
  };

  return { isLoggedIn, data };
};
