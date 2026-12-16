/**
 * NumberIndicator - 이미지 위 "1/10" 표시 (Figma: 03 Component/pagination/number indicator)
 *
 * @description 사진 슬라이드 위에 겹쳐 현재 순서를 보여 줍니다.
 * - current / total: 현재 순서 / 전체 개수
 * - onPress: 넘기면 오른쪽에 더보기(+)가 보이고 누를 수 있습니다 (Figma의 Show icon)
 *
 * @example
 * <NumberIndicator current={1} total={10} onPress={handleOpenGallery} />
 */
import { Pressable, Text } from 'react-native';

import { color, palette } from '@/constants/colors';

import { Icon } from './Icon';

export type NumberIndicatorProps = {
  current: number;
  total: number;
  onPress?: () => void;
};

export const NumberIndicator = (props: NumberIndicatorProps) => {
  const { current, total, onPress } = props;

  return (
    <Pressable
      accessibilityRole={onPress ? 'button' : 'text'}
      accessibilityLabel={`${total}장 중 ${current}번째${onPress ? ', 전체 보기' : ''}`}
      disabled={!onPress}
      hitSlop={10}
      onPress={onPress}
      className="flex-row items-center gap-2 self-start rounded-full px-8 py-2"
      style={{ backgroundColor: palette.neutral.black20 }}
    >
      <Text className="typo-KR_Body_12_SB text-text-white">{current}</Text>
      <Text className="typo-KR_Body_12_R text-text-white">/</Text>
      <Text className="typo-KR_Body_12_R text-text-white">{total}</Text>
      {onPress ? <Icon name="plus" size={12} color={color.icon.icWhite} /> : null}
    </Pressable>
  );
};
