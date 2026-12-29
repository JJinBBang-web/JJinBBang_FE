/**
 * VerifyPromptCard - 학교 인증을 권하는 카드 (Figma: 리뷰/인증 유도 카드)
 *
 * @description 미인증 사용자에게 흐린 리뷰 위에 띄웁니다. 위치는 쓰는 쪽에서 정합니다.
 *
 * @example
 * <VerifyPromptCard onPressVerify={handleVerifySchool} />
 */
import { Text, View } from 'react-native';

import LockBackground from '@/assets/icons/review/lockBackground.svg';
import LockDocument from '@/assets/icons/review/lockDocument.svg';
import { shadows } from '@/constants/shadows';
import { Button } from '@/shared/components/Button';

export type VerifyPromptCardProps = {
  onPressVerify: () => void;
};

const ILLUSTRATION_WIDTH = 239;
const ILLUSTRATION_HEIGHT = 120;
const DOCUMENT_WIDTH = 78;
const DOCUMENT_HEIGHT = 66;

/** 잠긴 문서 그림 (Figma: lockIllustration) */
const LockIllustration = () => (
  <View className="items-center justify-center overflow-hidden rounded-12 bg-surface-graySubtlest">
    <LockBackground width={ILLUSTRATION_WIDTH} height={ILLUSTRATION_HEIGHT} />
    <View className="absolute rounded-12" style={shadows.elevated}>
      <LockDocument width={DOCUMENT_WIDTH} height={DOCUMENT_HEIGHT} />
    </View>
  </View>
);

export const VerifyPromptCard = (props: VerifyPromptCardProps) => {
  const { onPressVerify } = props;

  return (
    <View
      className="w-[279px] gap-24 rounded-16 bg-surface-white px-20 pb-20 pt-24"
      style={shadows.raised}
    >
      <View className="gap-16">
        <LockIllustration />
        <View className="gap-4">
          <Text className="typo-KR_Headline_18_B text-center text-text-01">
            <Text className="text-text-primary">학교 인증</Text>
            {'하고\n선배들의 찐후기 보기'}
          </Text>
          <Text className="typo-KR_Body_14_R text-center text-text-02">
            학교 웹메일이나 합격증으로 인증할 수 있어요
          </Text>
        </View>
      </View>
      <Button size="large" text="학교 인증하기" className="w-full" onPress={onPressVerify} />
    </View>
  );
};
