/**
 * OxQuestionRow - 항목 이름과 O·X 버튼 한 쌍 (Figma: 리뷰 작성 거주 평가 줄, oxButton)
 *
 * @description 「방음」처럼 한 항목에 대해 O(그렇다) 또는 X(아니다)를 고르는 줄입니다. 아래쪽에 구분선이 있습니다.
 * - value: 'o' / 'x' / 비어 있음(고르지 않음)
 * - 고른 버튼을 다시 누르면 선택이 풀립니다. O와 X는 함께 고를 수 없습니다.
 * - 접근성: 줄 전체가 항목 이름의 radiogroup이고, 버튼은 「그렇다」·「아니다」로 읽힙니다.
 *   고른 버튼은 색과 함께 흰 기호로 바뀌어 색만으로 구분하지 않습니다.
 *
 * @example
 * <OxQuestionRow label="방음" value={answers.soundproof} onChange={(value) => setAnswer('soundproof', value)} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon, type IconName } from '@/shared/components/Icon';

export type OxValue = 'o' | 'x';

export type OxQuestionRowProps = {
  label: string;
  value?: OxValue;
  onChange: (value: OxValue | undefined) => void;
};

const BUTTONS: { value: OxValue; icon: IconName; label: string; selectedClassName: string }[] = [
  { value: 'o', icon: 'circle', label: '그렇다', selectedClassName: 'bg-surface-positive' },
  { value: 'x', icon: 'close', label: '아니다', selectedClassName: 'bg-surface-negative' },
];

export const OxQuestionRow = (props: OxQuestionRowProps) => {
  const { label, value, onChange } = props;

  return (
    <View
      accessibilityRole="radiogroup"
      accessibilityLabel={label}
      className="flex-row items-center gap-10 border-b border-divider-02 py-10"
    >
      <Text className="typo-KR_Body_14_SB flex-1 text-text-01">{label}</Text>
      {BUTTONS.map((button) => {
        const isSelected = value === button.value;
        return (
          <Pressable
            key={button.value}
            accessibilityRole="radio"
            accessibilityLabel={button.label}
            aria-checked={isSelected}
            onPress={() => onChange(isSelected ? undefined : button.value)}
            className={`h-[44px] w-[44px] items-center justify-center rounded-full ${
              isSelected ? button.selectedClassName : 'border border-border-disabled bg-background-white'
            }`}
          >
            <Icon
              name={button.icon}
              size={20}
              color={isSelected ? color.icon.icWhite : color.icon.icGrayLight}
            />
          </Pressable>
        );
      })}
    </View>
  );
};
