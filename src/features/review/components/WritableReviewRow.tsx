/**
 * WritableReviewRow - 아직 쓰지 않은 후기를 알려주는 한 줄 (Figma: writableReviewRow)
 *
 * @example
 * <WritableReviewRow count={1} description="이 집 중개사는 어땠나요?" onPress={handleWriteAgentReview} />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';
import { PressableSurface } from '@/shared/components/PressableSurface';

export type WritableReviewRowProps = {
  count: number;
  description: string;
  onPress: () => void;
};

export const WritableReviewRow = (props: WritableReviewRowProps) => {
  const { count, description, onPress } = props;
  const title = `작성 가능한 후기 ${count}`;

  return (
    <PressableSurface
      accessibilityLabel={`${title}, ${description}`}
      onPress={onPress}
      className="min-h-[61px] flex-row items-center gap-10 rounded-8 bg-surface-primarySubtler px-16 py-10"
    >
      <Icon name="message" size={20} color={color.icon.icPrimary} />
      <View className="flex-1">
        <Text className="typo-KR_Body_14_SB text-text-01">{title}</Text>
        <Text className="typo-KR_Body_12_R text-text-02">{description}</Text>
      </View>
      <Icon name="chevron-right-20" size={18} />
    </PressableSurface>
  );
};
