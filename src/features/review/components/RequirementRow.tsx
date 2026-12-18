/**
 * RequirementRow - 리뷰 작성 조건이나 안내 한 줄 (Figma: requirementRow)
 *
 * @example
 * <RequirementRow icon="camera-fill" text="방 사진 1장 이상 올리기" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon, type IconName } from '@/shared/components/Icon';

export type RequirementRowProps = {
  icon: IconName;
  text: string;
};

export const RequirementRow = (props: RequirementRowProps) => {
  const { icon, text } = props;

  return (
    <View className="flex-row items-center gap-4">
      <View className="h-24 w-24 items-center justify-center">
        <Icon name={icon} size={16} color={color.icon.icGray} />
      </View>
      <Text className="typo-KR_Body_14_R flex-1 text-text-02">{text}</Text>
    </View>
  );
};
