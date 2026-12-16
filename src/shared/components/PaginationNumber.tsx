/**
 * PaginationNumber - 숫자 페이지 버튼 하나 (Figma: 03 Component/pagination/pagination_number)
 *
 * @description props 이름과 값은 Figma variant 그대로입니다. 여러 개를 가로로 이어 붙여 씁니다.
 * - type: number / pre / next / double_pre / double_next
 * - page: 페이지 번호 (type=number에서 필수)
 * - state: selected / default (type=number에서만)
 *
 * @example
 * <PaginationNumber type="pre" onPress={handlePrev} />
 * <PaginationNumber type="number" page={1} state="selected" onPress={handlePressPage} />
 */
import { Pressable, Text } from 'react-native';

import { Icon, type IconName } from './Icon';

type ArrowType = 'pre' | 'next' | 'double_pre' | 'double_next';

export type PaginationNumberProps = { onPress?: () => void } & (
  | { type: 'number'; page: number; state?: 'selected' | 'default' }
  | { type: ArrowType; page?: never; state?: never }
);

const ARROW: Record<ArrowType, { icon: IconName; label: string; width: string }> = {
  pre: { icon: 'chevron-left-24', label: '이전 페이지', width: 'w-[60px]' },
  next: { icon: 'chevron-right-24', label: '다음 페이지', width: 'w-[60px]' },
  double_pre: { icon: 'chevronDouble-left-24', label: '맨 앞 페이지', width: 'w-40' },
  double_next: { icon: 'chevronDouble-right-24', label: '맨 뒤 페이지', width: 'w-40' },
};

export const PaginationNumber = (props: PaginationNumberProps) => {
  const { type, page, state = 'default', onPress } = props;

  if (type !== 'number') {
    const { icon, label, width } = ARROW[type];
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        className={`h-40 items-center justify-center bg-background-white ${width}`}
      >
        <Icon name={icon} size={24} />
      </Pressable>
    );
  }

  const isSelected = state === 'selected';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${page}페이지`}
      accessibilityState={{ selected: isSelected }}
      onPress={onPress}
      className={`h-40 min-w-[40px] items-center justify-center rounded-10 ${
        isSelected ? 'bg-surface-primary' : 'bg-background-white'
      }`}
    >
      <Text className={`typo-KR_Body_14_SB ${isSelected ? 'text-text-white' : 'text-text-03'}`}>
        {page}
      </Text>
    </Pressable>
  );
};
