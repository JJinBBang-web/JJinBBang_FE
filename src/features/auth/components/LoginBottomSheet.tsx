/**
 * LoginBottomSheet - 로그인이 필요한 동작을 했을 때 올라오는 시트 (Figma: loginBottomSheet, type=sheet)
 *
 * @description 카카오 로그인 요청은 화면에서 처리합니다.
 *
 * @example
 * <LoginBottomSheet isOpen={isLoginOpen} onClose={handleCloseLogin} onPressKakaoLogin={handleKakaoLogin} />
 */
import { Text, View } from 'react-native';

import { Avatar } from '@/shared/components/Avatar';
import { BottomSheet } from '@/shared/components/BottomSheet';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';

export type LoginBottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  onPressKakaoLogin: () => void;
};

export const LoginBottomSheet = (props: LoginBottomSheetProps) => {
  const { isOpen, onClose, onPressKakaoLogin } = props;

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} hasCloseButton>
      <View className="gap-32 px-16 py-8">
        <View className="items-center gap-12">
          <Avatar size={56} />
          <View className="items-center gap-4">
            <Text className="typo-KR_Headline_20_B text-center text-text-01">
              {'3초면 끝나요\n로그인하고 찐후기 보기'}
            </Text>
            <Text className="typo-KR_Body_14_R text-center text-text-02">
              학교 인증하면 우리 학교 리뷰를 모두 볼 수 있어요
            </Text>
          </View>
        </View>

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
