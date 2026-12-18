/**
 * Select - 글자와 화살표만 있는 작은 선택 버튼 (Figma: 03 Component/dropdown/select)
 *
 * @description 정렬·필터처럼 목록 위에 놓입니다. 누르면 무엇을 열지는 화면에서 정합니다. (예: BottomSheet)
 * - size: small(12) / medium(14) / large(16)
 *
 * @example
 * <Select size="medium" label="최신순" onPress={handleOpenSortSheet} />
 */
import { Pressable, type PressableProps, Text } from 'react-native';

import { Icon } from './Icon';

export type SelectSize = 'small' | 'medium' | 'large';

export type SelectProps = Omit<PressableProps, 'children' | 'style' | 'className'> & {
  label: string;
  size?: SelectSize;
};

const LABEL_STYLE: Record<SelectSize, string> = {
  small: 'typo-KR_Body_12_R',
  medium: 'typo-KR_Body_14_R',
  large: 'typo-KR_Body_16_R',
};

export const Select = (props: SelectProps) => {
  const { label, size = 'medium', ...pressableProps } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={10}
      {...pressableProps}
      className="flex-row items-center gap-4 self-start"
    >
      <Text className={`text-text-02 ${LABEL_STYLE[size]}`}>{label}</Text>
      <Icon name="chevron-down-16" size={12} />
    </Pressable>
  );
};
