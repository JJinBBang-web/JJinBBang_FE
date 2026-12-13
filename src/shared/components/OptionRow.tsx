/**
 * OptionRow - 제목과 설명이 있는 선택지 한 줄 (Figma: optionRow)
 *
 * @description 누르면 바로 다음 단계로 넘어가는 선택지에 사용합니다. (예: 리뷰 종류 고르기)
 * 고른 상태를 보여줘야 하면 RadioCard를 사용합니다.
 *
 * @example
 * <OptionRow title="자취방" description="원룸, 투룸, 오피스텔" onPress={handleSelectRoom} />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';

import { Icon } from './Icon';
import { PressableSurface } from './PressableSurface';

export type OptionRowProps = {
  title: string;
  description: string;
  onPress: () => void;
};

export const OptionRow = (props: OptionRowProps) => {
  const { title, description, onPress } = props;

  return (
    <PressableSurface
      accessibilityLabel={`${title}, ${description}`}
      onPress={onPress}
      className="min-h-[71px] flex-row items-center gap-12 rounded-12 border border-border-disabled bg-background-white py-12 pl-16 pr-12"
    >
      <View className="flex-1">
        <Text className="typo-KR_Body_16_SB text-text-01">{title}</Text>
        <Text className="typo-KR_Body_14_R text-text-04">{description}</Text>
      </View>
      <Icon name="chevron-right-20" size={20} color={color.icon.icGray} />
    </PressableSurface>
  );
};
