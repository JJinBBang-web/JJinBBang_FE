/**
 * CriteriaSummary - 합격증 인증 기준 한눈에 보기 (Figma: criteriaSummary)
 *
 * @description 누르면 자세한 기준(VerifyGuideSheet)을 엽니다.
 *
 * @example
 * <CriteriaSummary onPress={handleOpenGuide} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type CriteriaSummaryProps = {
  onPress: () => void;
};

export const CriteriaSummary = (props: CriteriaSummaryProps) => {
  const { onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="인증 기준 자세히 보기"
      onPress={onPress}
      className="flex-row gap-12 rounded-12 bg-surface-primarySubtler px-[14px] py-12"
    >
      <View className="flex-1">
        <Text className="typo-KR_Body_14_SB text-text-01">
          대학 ‘이름’과 ‘합격’이 보이는 화면만 인증돼요
        </Text>
        <Text className="typo-KR_Body_12_R text-text-02">
          문자·카톡으로 받은 합격 안내 캡처는 안 돼요
        </Text>
      </View>
      <View className="pt-4">
        <Icon name="circleInfo" size={16} color={color.icon.icGrayDark} />
      </View>
    </Pressable>
  );
};
