/**
 * RadioCard - 카드 모양 라디오 버튼 (Figma: 03 Component/radio button/radio button with card)
 *
 * @description 여러 항목 중 하나만 고를 때 사용합니다. 너비는 부모를 따라갑니다.
 * - type: on / off
 * - RadioCard (Figma style=basic): 동그라미와 라벨
 * - RadioIconCard (Figma style=icon): 그림, 제목, 설명. 고르지 않은 카드는 흐리게 보입니다.
 *
 * @example
 * <RadioCard label="원룸" type="on" onPress={handleSelectOneRoom} />
 * <RadioIconCard icon={<Image source={thumbsUp} />} label="추천해요" description="다시 살아도 괜찮아요"
 *   type="off" onPress={handleRecommend} />
 */
import type { ReactNode } from 'react';

import { Pressable, type PressableProps, Text, View } from 'react-native';

import { RadioMark, type RadioType } from './Radio';

export type RadioCardProps = Omit<PressableProps, 'children' | 'style' | 'className'> & {
  label: string;
  type?: RadioType;
};

export type RadioIconCardProps = RadioCardProps & {
  /** 24 크기 그림 */
  icon: ReactNode;
  description: string;
};

export const RadioCard = (props: RadioCardProps) => {
  const { label, type = 'off', ...pressableProps } = props;
  const isOn = type === 'on';

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      aria-checked={isOn}
      {...pressableProps}
      className={`min-h-[56px] flex-row items-center gap-8 rounded-16 border bg-surface-white px-16 ${isOn ? 'border-border-primary' : 'border-border-inactive3'}`}
    >
      <RadioMark type={type} />
      <Text className={`typo-KR_Body_16_R shrink ${isOn ? 'text-text-01' : 'text-text-02'}`}>
        {label}
      </Text>
    </Pressable>
  );
};

export const RadioIconCard = (props: RadioIconCardProps) => {
  const { icon, label, description, type = 'off', ...pressableProps } = props;
  const isOn = type === 'on';

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`${label}, ${description}`}
      aria-checked={isOn}
      {...pressableProps}
      className={`min-h-[78px] flex-row items-center gap-12 rounded-12 border bg-surface-white px-16 ${isOn ? 'border-border-primary' : 'border-border-disabled opacity-50'}`}
    >
      <View className="h-[44px] w-[44px] items-center justify-center rounded-full bg-background-graySubtle">
        {icon}
      </View>
      <View className="shrink">
        <Text className="typo-KR_Body_16_SB text-text-02">{label}</Text>
        <Text className="typo-KR_Body_14_R text-text-02">{description}</Text>
      </View>
    </Pressable>
  );
};
