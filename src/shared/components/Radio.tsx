/**
 * Radio - 라디오 버튼 (Figma: 03 Component/radio button/radio button, radio button with label)
 *
 * @description 여러 항목 중 하나만 고를 때 사용합니다. 항목들은 accessibilityRole="radiogroup"인 View로 묶습니다.
 * - type: on / off
 * - size: large(24) / small(20)
 * - weight: 글자 굵기 regular / semibold
 * - 카드 모양이 필요하면 RadioCard를 사용합니다.
 *
 * @example
 * <Radio label="월세" type={rentType === 'monthly' ? 'on' : 'off'} onPress={handleSelectMonthly} />
 */
import { Pressable, type PressableProps, Text, View } from 'react-native';

export type RadioType = 'on' | 'off';
export type RadioSize = 'large' | 'small';
export type RadioWeight = 'regular' | 'semibold';

export type RadioProps = Omit<PressableProps, 'children' | 'style' | 'className'> & {
  label: string;
  type?: RadioType;
  size?: RadioSize;
  weight?: RadioWeight;
};

type RadioMarkProps = {
  type: RadioType;
  size?: RadioSize;
};

const SIZE_STYLE = {
  large: { gap: 'gap-8', box: 'h-24 w-24', ring: 'h-20 w-20', dot: 'h-10 w-10' },
  small: { gap: 'gap-4', box: 'h-20 w-20', ring: 'h-[16px] w-[16px]', dot: 'h-8 w-8' },
} as const;

const LABEL_STYLE: Record<RadioSize, Record<RadioWeight, string>> = {
  large: { regular: 'typo-KR_Body_16_R', semibold: 'typo-KR_Body_16_SB' },
  small: { regular: 'typo-KR_Body_14_R', semibold: 'typo-KR_Body_14_SB' },
};

const RING_STYLE: Record<RadioType, string> = {
  on: 'bg-surface-primarySubtle',
  off: 'border border-border-grayDark',
};

/** 동그라미만 그립니다. 누르는 동작은 Radio와 RadioCard가 맡습니다. */
export const RadioMark = (props: RadioMarkProps) => {
  const { type, size = 'large' } = props;
  const { box, ring, dot } = SIZE_STYLE[size];

  return (
    <View className={`items-center justify-center ${box}`}>
      <View className={`items-center justify-center rounded-full ${ring} ${RING_STYLE[type]}`}>
        {type === 'on' ? <View className={`rounded-full bg-icon-icPrimary ${dot}`} /> : null}
      </View>
    </View>
  );
};

export const Radio = (props: RadioProps) => {
  const { label, type = 'off', size = 'large', weight = 'regular', ...pressableProps } = props;

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      aria-checked={type === 'on'}
      hitSlop={10}
      {...pressableProps}
      className={`flex-row items-center self-start ${SIZE_STYLE[size].gap}`}
    >
      <RadioMark type={type} size={size} />
      <Text
        className={`shrink ${LABEL_STYLE[size][weight]} ${type === 'on' ? 'text-text-01' : 'text-text-02'}`}
      >
        {label}
      </Text>
    </Pressable>
  );
};
