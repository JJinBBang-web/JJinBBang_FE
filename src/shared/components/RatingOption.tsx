/**
 * RatingOption - 3단계 평가 선택 버튼 (Figma: ratingOption)
 *
 * @description 추천해요 · 보통이에요 · 비추천해요 중 하나를 고르는 라디오 버튼 한 개입니다. 크기 104×100.
 * - type: good(추천해요) / neutral(보통이에요) / bad(비추천해요)
 * - state: 보통은 넘기지 않습니다. 누름(pressed)은 자동으로 처리되고,
 *   고른 모양은 `state="selected"`, 비활성은 `state="disabled"`로 지정합니다.
 *   고른 상태는 색 · 채움 아이콘 · 2px 테두리 · 굵은 글자를 함께 바꿔 색만으로 구분하지 않습니다.
 * - layout: fixed(104×100, 기본) / fill(부모 너비를 나눠 채움, 높이 88. feedBanner 안에서 사용)
 * - 접근성: role=radio, 고르면 checked. 세 개를 묶는 그룹(radiogroup)은 쓰는 쪽에서 감싸 주세요.
 *
 * @example
 * <View className="flex-row justify-between">
 *   {(['good', 'neutral', 'bad'] as const).map((rating) => (
 *     <RatingOption
 *       key={rating}
 *       type={rating}
 *       state={value === rating ? 'selected' : undefined}
 *       onPress={() => setValue(rating)}
 *     />
 *   ))}
 * </View>
 */
import { useState } from 'react';

import { Pressable, type PressableProps, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { JjinbbangFace, type JjinbbangFaceType } from '@/shared/components/JjinbbangFace';
import { RATING_LABEL, type RatingType } from '@/shared/components/rating';

export type RatingOptionState = 'default' | 'pressed' | 'selected' | 'disabled';

export type RatingOptionLayout = 'fixed' | 'fill';

export type RatingOptionProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  type: RatingType;
  state?: RatingOptionState;
  layout?: RatingOptionLayout;
};

type Appearance = {
  backgroundColor: string;
  borderColor: string;
  borderWidth: number;
  labelColor: string;
  labelClassName: string;
  iconColor: string;
  faceType: JjinbbangFaceType;
};

/** 평가 종류와 상관없이 같은 모양인 상태 (Figma state=default · pressed · disabled) */
const COMMON_APPEARANCE: Record<Exclude<RatingOptionState, 'selected'>, Appearance> = {
  default: {
    backgroundColor: color.background.white,
    borderColor: color.divider['02'],
    borderWidth: 1,
    labelColor: color.text['02'],
    labelClassName: 'typo-KR_Body_14_R',
    iconColor: color.icon.icGray,
    faceType: 'default',
  },
  pressed: {
    backgroundColor: color.background.graySubtler,
    borderColor: color.border.grayDark,
    borderWidth: 1,
    labelColor: color.text['01'],
    labelClassName: 'typo-KR_Body_14_R',
    iconColor: color.icon.icGrayDark,
    faceType: 'default',
  },
  disabled: {
    backgroundColor: color.surface.graySubtlest,
    borderColor: color.divider['02'],
    borderWidth: 1,
    labelColor: color.text['04'],
    labelClassName: 'typo-KR_Body_14_R',
    iconColor: color.icon.icDisabled,
    faceType: 'default',
  },
};

/** 고른 상태는 평가마다 색이 다릅니다. (Figma state=selected) */
const SELECTED_APPEARANCE: Record<RatingType, Appearance> = {
  good: {
    backgroundColor: color.surface.positiveSubtle,
    borderColor: color.surface.positive,
    borderWidth: 2,
    labelColor: color.text.positive,
    labelClassName: 'typo-KR_Body_14_SB',
    iconColor: color.surface.positive,
    faceType: 'fill',
  },
  neutral: {
    backgroundColor: color.background.graySubtler,
    borderColor: color.icon.icGrayLight,
    borderWidth: 2,
    labelColor: color.text['01'],
    labelClassName: 'typo-KR_Body_14_SB',
    iconColor: color.icon.icGrayDark,
    faceType: 'fill',
  },
  bad: {
    backgroundColor: color.surface.negativeSubtle,
    borderColor: color.surface.negative,
    borderWidth: 2,
    labelColor: color.text.negative,
    labelClassName: 'typo-KR_Body_14_SB',
    iconColor: color.surface.negative,
    faceType: 'fill',
  },
};

const LAYOUT_STYLE: Record<RatingOptionLayout, string> = {
  fixed: 'h-[100px] w-[104px]',
  fill: 'h-[88px] flex-1',
};

/** Figma 아이콘 크기 */
const FACE_SIZE = 36;

export const RatingOption = (props: RatingOptionProps) => {
  const { type, state, layout = 'fixed', ...pressableProps } = props;

  const [isPressed, setIsPressed] = useState(false);
  const isDisabled = state === 'disabled';
  const isSelected = state === 'selected';
  const label = RATING_LABEL[type];

  const visualState: RatingOptionState = state ?? (isPressed ? 'pressed' : 'default');
  const appearance =
    visualState === 'selected' ? SELECTED_APPEARANCE[type] : COMMON_APPEARANCE[visualState];

  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={label}
      aria-checked={isSelected}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      {...pressableProps}
      onPressIn={(event) => {
        setIsPressed(true);
        pressableProps.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setIsPressed(false);
        pressableProps.onPressOut?.(event);
      }}
      className={`items-center justify-center rounded-12 p-12 ${LAYOUT_STYLE[layout]}`}
      style={{
        backgroundColor: appearance.backgroundColor,
        borderColor: appearance.borderColor,
        borderWidth: appearance.borderWidth,
      }}
    >
      <View className="items-center gap-4">
        <JjinbbangFace
          name={type}
          type={appearance.faceType}
          size={FACE_SIZE}
          color={appearance.iconColor}
        />
        <Text
          numberOfLines={1}
          className={`text-center ${appearance.labelClassName}`}
          style={{ color: appearance.labelColor }}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
};
