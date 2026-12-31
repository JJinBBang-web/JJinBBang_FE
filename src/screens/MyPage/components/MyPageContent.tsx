/**
 * MyPageContent - 로그인한 사람의 MY 화면 본문 (Figma: 마이페이지_01·02, 학교 인증_04, 리뷰 탭_09 / 화면정의서 MY-01)
 *
 * @description 위에서부터 프로필, 활동 요약, 학교 인증 안내, 작성 가능한 후기, 내가 쓴 찐빵, 메뉴, 로그아웃 순서입니다.
 * 오른쪽 아래에 후기 쓰기 버튼이 떠 있고, 목록 끝이 가려지지 않도록 아래 여백을 둡니다.
 * 로그아웃은 「로그아웃할까요?」를 한 번 물은 뒤에 하고, 그러면 로그인 전 MY로 바뀝니다.
 *
 * 아직 연결하지 않은 것 (아래 TODO)
 * - 이동할 화면이 아직 없는 곳: 작성 안내 시트(WRT-01), 중개사 후기 쓰기(AGT-02), 후기 상세(RVD-01),
 *   내가 쓴 찐빵 전체(MY-02), 메뉴 하위 화면(MY-03)
 * - 로그아웃 API와 인증 안내를 닫았다는 기록
 *
 * @example
 * <MyPageContent data={data} />
 */
import { useState } from 'react';

import { Pressable, ScrollView, Text, View } from 'react-native';

import { router } from 'expo-router';

import { useSessionStore } from '@/features/auth/store/useSessionStore';
import { ActivitySummary } from '@/features/profile/components/ActivitySummary';
import { ProfileHeader } from '@/features/profile/components/ProfileHeader';
import type { VerifyChipProps } from '@/features/profile/components/VerifyChip';
import { WritableReviewRow } from '@/features/review/components/WritableReviewRow';
import { WriteFab } from '@/features/review/components/WriteFab';
import { VerifyStatusBanner } from '@/features/verify/components/VerifyStatusBanner';
import type { MyPageData, MyProfile } from '@/screens/MyPage/types/myPage';
import { Dialog } from '@/shared/components/Dialog';

import { MyMenuList, type MyMenuId } from './MyMenuList';
import { MyReviewSection } from './MyReviewSection';

export type MyPageContentProps = {
  data: MyPageData;
};

/** 떠 있는 후기 쓰기 버튼(56) 높이와 위아래 여백을 더한 값. 목록 끝이 버튼에 가려지지 않게 합니다. */
const FAB_SAFE_SPACE = 88;

const getVerifyChip = (profile: MyProfile): VerifyChipProps => {
  switch (profile.verifyStatus) {
    case 'verified':
      return { status: 'verified', label: `${profile.schoolName ?? '학교'} 인증 완료` };
    case 'reviewing':
      return { status: 'reviewing', label: '검수중' };
    case 'unverified':
      return { status: 'unverified', label: '학교 미인증' };
  }
};

export const MyPageContent = (props: MyPageContentProps) => {
  const { data } = props;
  const [isVerifyNoticeClosed, setIsVerifyNoticeClosed] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const signOut = useSessionStore((state) => state.signOut);

  const verifyNotice = isVerifyNoticeClosed ? undefined : data.verifyNotice;

  const handleVerify = () => router.push('/verify');
  // TODO: 닫았다는 기록을 남겨 다음에 들어와도 다시 보이지 않게 합니다 (완료 안내는 한 번만).
  const handleCloseVerifyNotice = () => setIsVerifyNoticeClosed(true);

  // TODO: 작성 안내 시트(WRT-01)를 만들면 그 시트를 먼저 띄웁니다.
  const handleWriteReview = () => router.push('/review-write');
  const handleWriteAgentReview = () => {
    // TODO: 중개사 후기 쓰기 화면(AGT-02)을 만들면 이동합니다.
  };
  const handleOpenReview = (reviewId: string) => {
    // TODO: 후기 상세 화면(RVD-01)이 생기면 reviewId로 이동합니다.
    void reviewId;
  };
  const handleOpenMyReviews = () => {
    // TODO: 내가 쓴 찐빵 전체 화면(MY-02)을 만들면 이동합니다.
  };
  const handlePressMenu = (menuId: MyMenuId) => {
    // TODO: 메뉴 하위 화면(MY-03)을 만들면 menuId에 맞는 화면으로 이동합니다. 공지사항·고객센터는 외부 링크(주소 미정)입니다.
    void menuId;
  };

  const handleOpenLogout = () => setIsLogoutOpen(true);
  const handleCloseLogout = () => setIsLogoutOpen(false);
  const handleConfirmLogout = () => {
    setIsLogoutOpen(false);
    // TODO: 로그아웃 API를 연결합니다.
    signOut();
  };

  return (
    <View className="flex-1">
      <ScrollView contentContainerStyle={{ paddingBottom: FAB_SAFE_SPACE }}>
        <ProfileHeader
          nickname={data.profile.nickname}
          email={data.profile.maskedEmail}
          imageUrl={data.profile.imageUrl}
          verifyChip={getVerifyChip(data.profile)}
        />

        <View className="px-16 pb-20">
          <ActivitySummary
            reviewCount={data.stats.reviewCount}
            likeCount={data.stats.likeCount}
            viewCount={data.stats.viewCount}
          />
        </View>

        {verifyNotice && (
          <View className="px-16">
            <VerifyStatusBanner
              status={verifyNotice.status}
              description={verifyNotice.description}
              onPressAction={handleVerify}
              onClose={handleCloseVerifyNotice}
            />
          </View>
        )}

        {data.writableReviewCount > 0 && (
          <View className="px-16 pb-16">
            <WritableReviewRow
              count={data.writableReviewCount}
              description="이 집 중개사는 어땠나요?"
              onPress={handleWriteAgentReview}
            />
          </View>
        )}

        <MyReviewSection
          reviews={data.recentReviews}
          onPressReview={handleOpenReview}
          onPressMore={handleOpenMyReviews}
          onPressWrite={handleWriteReview}
        />

        <MyMenuList onPressMenu={handlePressMenu} />

        <Pressable
          accessibilityRole="button"
          onPress={handleOpenLogout}
          className="items-center self-center px-16 py-24"
        >
          <Text className="typo-KR_Body_14_R text-text-03">로그아웃</Text>
        </Pressable>
      </ScrollView>

      <View className="absolute bottom-24 right-16">
        <WriteFab onPress={handleWriteReview} />
      </View>

      <Dialog
        isOpen={isLogoutOpen}
        title="로그아웃할까요?"
        primary={{ text: '로그아웃', onPress: handleConfirmLogout }}
        secondary={{ text: '닫기', onPress: handleCloseLogout }}
        onClose={handleCloseLogout}
      />
    </View>
  );
};
