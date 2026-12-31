/**
 * GuestMyPage - 로그인하지 않은 사람의 MY 화면 본문 (Figma: 마이페이지_03 비로그인 / 화면정의서 MY-01-4)
 *
 * @description 로그인하면 할 수 있는 일 세 가지와 카카오 로그인 버튼, 고객 지원 링크를 보여 줍니다.
 *
 * 「카카오 로그인」을 누르면 로그인하고, 처음 온 사람은 약관 동의 화면으로 갑니다.
 *
 * 아직 연결하지 않은 것 (아래 TODO)
 * - 카카오 로그인 API, 고객 지원 링크(공지사항·고객센터 주소 미정, 이용약관 전문)
 *
 * @example
 * <GuestMyPage />
 */
import { ScrollView, Text, View } from 'react-native';

import { router } from 'expo-router';

import { useSessionStore } from '@/features/auth/store/useSessionStore';
import { BenefitCard, type BenefitCardProps } from '@/features/profile/components/BenefitCard';
import { Avatar } from '@/shared/components/Avatar';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';

const BENEFITS: BenefitCardProps[] = [
  {
    icon: 'pencil-fill',
    title: '첫 리뷰 쓰고 기프티콘 응모하기',
    description: '이벤트 기간에 첫 리뷰를 남기면 응모할 수 있어요',
  },
  {
    icon: 'heart-fill',
    title: '좋아요한 리뷰 다시 보기',
    description: '마음에 드는 리뷰에 좋아요를 누르면 MY에 모여요',
  },
  {
    icon: 'graduation-fill',
    title: '학교 인증하고 우리 학교 리뷰 보기',
    description: '로그인 후 학교 메일로 인증하면 열려요',
  },
];

const SUPPORT_LINKS = ['공지사항', '고객센터', '이용약관'] as const;

export const GuestMyPage = () => {
  const signIn = useSessionStore((state) => state.signIn);

  const handleKakaoLogin = () => {
    // TODO: 카카오 로그인 API를 연결하고, 성공했을 때만 아래를 실행합니다.
    // 처음 가입하는 사람인지는 응답으로 정합니다. 지금은 늘 처음 온 사람으로 봅니다.
    const isNewUser = true;
    signIn(isNewUser);
    if (isNewUser) router.push('/terms');
  };
  const handleOpenSupportLink = (link: (typeof SUPPORT_LINKS)[number]) => {
    // TODO: 공지사항·고객센터는 외부 링크(주소 미정), 이용약관은 약관 전문으로 연결합니다.
    void link;
  };

  return (
    <ScrollView>
      <View className="gap-32 px-20 pb-20 pt-24">
        <View className="items-center gap-12 px-12 pt-40">
          <Avatar size={56} />
          <View className="items-center gap-4">
            <Text accessibilityRole="header" className="typo-KR_Body_18_SB text-center text-text-01">
              로그인하고 내 활동을 모아보세요
            </Text>
            <Text className="typo-KR_Body_14_R text-center text-text-02">
              쓴 리뷰와 좋아요한 리뷰를 한곳에서 볼 수 있어요
            </Text>
          </View>
        </View>

        <View>
          {BENEFITS.map((benefit) => (
            <BenefitCard key={benefit.title} {...benefit} />
          ))}
        </View>

        <View className="gap-8">
          <Button
            size="large"
            type="kakao"
            text="카카오 로그인"
            leftIcon={(contentColor) => <Icon name="logoKakao" size={20} color={contentColor} />}
            onPress={handleKakaoLogin}
            className="w-full"
          />
          <View className="flex-row items-center justify-center gap-8">
            {SUPPORT_LINKS.map((link, index) => (
              <View key={link} className="flex-row items-center gap-8">
                {index > 0 && <Text className="typo-KR_Body_12_R text-text-02">·</Text>}
                <Text
                  accessibilityRole="link"
                  onPress={() => handleOpenSupportLink(link)}
                  className="typo-KR_Body_12_R text-text-02"
                >
                  {link}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};
