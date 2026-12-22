/**
 * LoginBottomSheet - 로그인이 필요한 동작을 했을 때 올라오는 시트 (Figma: loginBottomSheet, type=sheet)
 *
 * @description 카카오 로그인 요청은 화면에서 처리합니다.
 * - reason: 무엇을 하려다 로그인이 필요해졌는지. 제목과 설명이 그에 맞게 바뀝니다 (화면정의서 ACC-01 호출 맥락별 부제)
 * - errorMessage: 로그인에 실패했을 때 버튼 위에 보여줄 문구
 *
 * @example
 * <LoginBottomSheet isOpen={isLoginOpen} reason="wishlist" onClose={handleCloseLogin} onPressKakaoLogin={handleKakaoLogin} />
 */
import { Text, View } from 'react-native';

import { Avatar } from '@/shared/components/Avatar';
import { BottomSheet } from '@/shared/components/BottomSheet';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';

/** default: 홈 등 일반 / wishlist: 방 찜 / like: 콘텐츠 좋아요 / writeReview: 리뷰 쓰기 */
export type LoginReason = 'default' | 'wishlist' | 'like' | 'writeReview';

export type LoginBottomSheetProps = {
  isOpen: boolean;
  reason?: LoginReason;
  errorMessage?: string;
  onClose: () => void;
  onPressKakaoLogin: () => void;
};

/** Figma 확정 페이지의 맥락별 로그인 시트 문구 */
const REASON_TEXT: Record<LoginReason, { title: string; description: string }> = {
  default: {
    title: '3초면 끝나요\n로그인하고 찐후기 보기',
    description: '학교 인증하면 우리 학교 리뷰를 모두 볼 수 있어요',
  },
  wishlist: {
    title: '로그인하고\n마음에 드는 방을 찜해보세요!',
    description: '찜한 방은 관심 목록에서 모아볼 수 있어요',
  },
  like: {
    title: '로그인하고\n좋아요를 눌러보세요',
    description: '마음에 드는 꿀팁을 저장할 수 있어요',
  },
  // TODO: 보상 문구가 「추첨으로 최대 25,000원 상당」으로 정해지면 바꿉니다 (화면정의서 A-9).
  writeReview: {
    title: '로그인하고\n리뷰 쓰면 최대 25,000원!',
    description: '첫 리뷰 작성 시 100% 기프티콘 증정',
  },
};

export const LoginBottomSheet = (props: LoginBottomSheetProps) => {
  const { isOpen, reason = 'default', errorMessage, onClose, onPressKakaoLogin } = props;
  const text = REASON_TEXT[reason];

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} hasCloseButton>
      <View className="gap-32 px-16 py-8">
        <View className="items-center gap-12">
          <Avatar size={56} />
          <View className="items-center gap-4">
            <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-center text-text-01">
              {text.title}
            </Text>
            <Text className="typo-KR_Body_14_R text-center text-text-02">{text.description}</Text>
          </View>
        </View>

        {errorMessage ? (
          <Text accessibilityRole="alert" className="typo-KR_Body_12_R text-center text-text-danger">
            {errorMessage}
          </Text>
        ) : null}

        <Button
          size="large"
          type="kakao"
          text="카카오 로그인"
          leftIcon={(contentColor) => <Icon name="logoKakao" size={20} color={contentColor} />}
          onPress={onPressKakaoLogin}
        />
      </View>
    </BottomSheet>
  );
};
