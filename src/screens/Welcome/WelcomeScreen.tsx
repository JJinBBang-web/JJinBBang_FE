/**
 * WelcomeScreen - 가입 완료 화면 (Figma: 홈 (비로그인)_04 가입 완료, 화면정의서 ACC-03)
 *
 * @description 가입을 마친 사람을 환영하고 학교 인증으로 이어 줍니다.
 * 「학교 인증하러 가기」는 학교 인증 화면으로, 「다음에 할래요」와 「건너뛰기」는 홈으로 갑니다.
 * 이 화면은 약관 동의 화면을 대신해서 열리므로, 뒤로 가도 약관 동의 화면으로 돌아가지 않습니다.
 *
 * 아직 연결하지 않은 것
 * - 닉네임과 프로필 사진: 가입 응답(또는 내 정보 API)이 생기면 아래 TODO 자리에서 받아 옵니다.
 */
import { ScrollView, Text, View } from 'react-native';

import { router } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BenefitCard, type BenefitCardProps } from '@/features/profile/components/BenefitCard';
import { AppBar, AppBarTextAction } from '@/shared/components/AppBar';
import { Avatar } from '@/shared/components/Avatar';
import { BottomCTA } from '@/shared/components/BottomCTA';

// TODO: 보상 문구가 「추첨으로 최대 25,000원 상당」으로 정해지면 두 번째 설명을 바꿉니다 (화면정의서 A-9).
const BENEFITS: BenefitCardProps[] = [
  {
    icon: 'graduation-fill',
    title: '우리 학교 리뷰 전체 열람',
    description: '인증하면 블러 없이 모든 후기를 볼 수 있어요',
  },
  {
    icon: 'pencil-fill',
    title: '리뷰 쓰고 최대 25,000원 받기',
    description: '첫 리뷰 작성 시 100% 기프티콘 증정',
  },
  {
    icon: 'heart-fill',
    title: '마음에 드는 방 찜하기',
    description: '관심 목록에 모아두고 비교해보세요',
  },
];

export const WelcomeScreen = () => {
  const insets = useSafeAreaInsets();
  // TODO: 가입한 사람의 닉네임으로 바꾸고, 아래 Avatar에 프로필 사진 주소(imageUrl)를 넘깁니다.
  const nickname = '찐빵이';

  const handleGoVerify = () => router.replace('/verify');
  const handleGoHome = () => router.replace('/');

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: insets.top }}>
      <AppBar
        depth="2+"
        hasLeading={false}
        actions={<AppBarTextAction text="건너뛰기" onPress={handleGoHome} />}
      />

      <ScrollView>
        <View className="gap-48 px-16 pb-24 pt-24">
          <View className="items-center gap-20">
            <Avatar size={100} />
            <View className="items-center gap-4">
              <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-center text-text-01">
                {`환영해요, ${nickname}님!\n이제 학교 인증만 하면 끝나요`}
              </Text>
              <Text className="typo-KR_Body_14_R text-center text-text-02">
                우리 학교 선배들의 후기를 모두 볼 수 있어요
              </Text>
            </View>
          </View>

          <View className="mt-12">
            {BENEFITS.map((benefit) => (
              <BenefitCard key={benefit.title} {...benefit} />
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        layout="vertical"
        primary={{ text: '학교 인증하러 가기', onPress: handleGoVerify }}
        secondary={{ text: '다음에 할래요', onPress: handleGoHome }}
      />
    </View>
  );
};
