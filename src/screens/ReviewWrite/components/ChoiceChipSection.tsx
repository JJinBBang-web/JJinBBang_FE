/**
 * ChoiceChipSection - 소제목과 하나만 고르는 칩 묶음 (Figma: 리뷰작성_A 방 정보·거주 시기)
 *
 * @description 고른 칩을 다시 누르면 선택이 풀립니다. 필수 항목도 다른 칩을 눌러 바꿀 수 있습니다.
 *
 * @example
 * <ChoiceChipSection label="방 유형" options={ROOM_TYPES} value={draft.roomType}
 *   onChange={(roomType) => update({ roomType })} />
 */
import { Text, View } from 'react-native';

import { Chip } from '@/shared/components/Chip';

export type ChoiceChipSectionProps<T extends string> = {
  label: string;
  options: readonly T[];
  value?: T;
  onChange: (value: T | undefined) => void;
};

export const ChoiceChipSection = <T extends string>(props: ChoiceChipSectionProps<T>) => {
  const { label, options, value, onChange } = props;

  return (
    <View className="gap-12">
      <Text className="typo-KR_Body_16_SB pt-8 text-text-02">{label}</Text>
      <View accessibilityRole="radiogroup" accessibilityLabel={label} className="flex-row flex-wrap gap-x-10 gap-y-12">
        {options.map((option) => {
          const isSelected = value === option;
          return (
            <Chip
              key={option}
              size="medium"
              text={option}
              state={isSelected ? 'selected' : 'default'}
              accessibilityRole="radio"
              aria-checked={isSelected}
              onPress={() => onChange(isSelected ? undefined : option)}
            />
          );
        })}
      </View>
    </View>
  );
};
