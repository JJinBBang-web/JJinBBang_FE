/**
 * Chip - 찐빵 ver.2 칩 (Figma: 03 Component/chip/Chip)
 *
 * @description 태그·카테고리·필터를 고르거나 지울 때 쓰는 작은 알약 버튼입니다. props 이름과 값은 Figma variant 이름을 따릅니다.
 * - size: small(글자 12, 높이 26) / medium(글자 14, 높이 37) / large(글자 16, 높이 44). 기본 small(Figma 기본 variant)
 * - shape: circle(완전 둥근 알약) / square(모서리 8 또는 10). 기본 circle
 * - chipStyle: line(테두리) / fill(면). Figma variant 이름은 `style`이지만 RN의 `style`과 겹쳐서 `chipStyle`로 받습니다. 기본 line
 * - state: default / selected / disabled. 기본 default. 선택 여부는 쓰는 쪽에서 들고 있다가 `state`로 넘깁니다.
 *   (Figma에 눌림·호버 variant는 없어서 따로 그리지 않습니다.)
 * - leftIcon / rightIcon: 아이콘 노드 또는 현재 글자색을 받아 아이콘을 그리는 함수. 아이콘 자리는 크기별 정사각형이고
 *   `CHIP_ICON_SIZE`로 크기를 알 수 있습니다. 예) Input chip은 오른쪽 닫기(X), Filter chip은 선택 시 왼쪽 체크
 * - className: 칩 바깥 배치(여백 등)만 조절합니다. 칩은 글자 폭만큼만 차지합니다(`self-start`).
 *
 * 칩 종류(Figma guide)는 모양이 아니라 쓰임입니다.
 * - Choice chip: 여러 옵션 중 1개만 고를 때 · Input chip: 지울 수 있는 값을 보여줄 때 · Filter chip: 여러 개를 골라 목록을 거를 때
 *   → 하나만 고르는 곳은 `accessibilityRole="radio"`, 여러 개 고르는 곳은 `"checkbox"`로 넘기세요. (선택 여부는 `state`로 알려 줍니다)
 *
 * 여러 개를 놓을 때는 `ChipGroup`을 쓰세요. 칩 사이 간격 6 · 왼쪽 여백 16 · 한 줄 가로 스크롤/줄바꿈(Figma guide)이 들어 있습니다.
 * 말줄임(`chip...`)은 쓰지 않습니다. (글자는 한 줄로 두고 칩이 글자 폭만큼 늘어납니다)
 *
 * @example
 * <Chip size="large" text="원룸" state={selected ? 'selected' : 'default'} onPress={handlePress} />
 * <Chip size="large" text="월세" rightIcon={(c) => <Icon name="close" size={14} color={c} />} />
 * <ChipGroup>
 *   <Chip size="large" text="전체" state="selected" />
 *   <Chip size="large" text="투룸" />
 * </ChipGroup>
 */
import { type ReactNode } from 'react';

import {
  Pressable,
  type PressableProps,
  type StyleProp,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import { color } from '@/constants/colors';

export type ChipSize = 'small' | 'medium' | 'large';
export type ChipShape = 'circle' | 'square';
export type ChipStyle = 'fill' | 'line';
export type ChipState = 'default' | 'selected' | 'disabled';

type ChipIcon = ReactNode | ((contentColor: string) => ReactNode);

export type ChipProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  text: string;
  size?: ChipSize;
  shape?: ChipShape;
  /** Figma variant `style`(fill · line). RN의 `style`과 겹쳐서 이름을 바꿨습니다. */
  chipStyle?: ChipStyle;
  state?: ChipState;
  leftIcon?: ChipIcon;
  rightIcon?: ChipIcon;
  /** 바깥 여백 등 배치용 클래스 (예: "mr-6"). 색·크기는 바꾸지 않습니다. */
  className?: string;
  style?: StyleProp<ViewStyle>;
};

type Appearance = {
  backgroundColor: string;
  /** 테두리(line 스타일)일 때만 있습니다. */
  borderColor?: string;
  contentColor: string;
  iconColor: string;
  /** 선택되면 글자가 SemiBold가 됩니다. */
  isBold: boolean;
};

/**
 * 사이즈별 레이아웃 (Tailwind 클래스, 값은 src/constants 토큰에서 옴)
 * - 높이는 안쪽 여백 + 글자 줄 높이(1.5배)로 정해집니다: 26 · 37 · 44
 */
const SIZE_STYLE = {
  small: {
    container: 'gap-2 px-8 py-4',
    squareRadius: 'rounded-8',
    textRegular: 'typo-KR_Body_12_R',
    textBold: 'typo-KR_Body_12_SB',
  },
  medium: {
    container: 'gap-2 px-10 py-8',
    squareRadius: 'rounded-10',
    textRegular: 'typo-KR_Body_14_R',
    textBold: 'typo-KR_Body_14_SB',
  },
  large: {
    container: 'gap-2 px-16 py-10',
    squareRadius: 'rounded-10',
    textRegular: 'typo-KR_Body_16_R',
    textBold: 'typo-KR_Body_16_SB',
  },
} as const;

/**
 * 스타일·상태별 색. 비활성(disabled)은 기본(default) 색에 투명도 40%만 더합니다.
 * - fill + selected의 아이콘 흰색은 Figma에 아이콘이 들어간 예시가 없어 글자색(흰색)에 맞춘 값입니다.
 */
const APPEARANCE: Record<ChipStyle, Record<Exclude<ChipState, 'disabled'>, Appearance>> = {
  line: {
    default: {
      backgroundColor: color.background.white,
      borderColor: color.border.disabled,
      contentColor: color.text['02'],
      iconColor: color.icon.icDefault,
      isBold: false,
    },
    selected: {
      backgroundColor: color.background.white,
      borderColor: color.border.primary,
      contentColor: color.text.primary,
      iconColor: color.icon.icPrimary,
      isBold: true,
    },
  },
  fill: {
    default: {
      backgroundColor: color.surface.graySubtle,
      contentColor: color.text['02'],
      iconColor: color.icon.icDefault,
      isBold: false,
    },
    selected: {
      backgroundColor: color.surface.primary,
      contentColor: color.text.white,
      iconColor: color.icon.icWhite,
      isBold: true,
    },
  },
};

const renderIcon = (icon: ChipIcon | undefined, iconColor: string, iconSize: number) => {
  if (icon === undefined || icon === null || icon === false) return null;

  return (
    <View
      className="shrink-0 items-center justify-center"
      style={{ width: iconSize, height: iconSize }}
    >
      {typeof icon === 'function' ? icon(iconColor) : icon}
    </View>
  );
};

export const Chip = (props: ChipProps) => {
  const {
    text,
    size = 'small',
    shape = 'circle',
    chipStyle = 'line',
    state = 'default',
    leftIcon,
    rightIcon,
    className,
    style,
    ...pressableProps
  } = props;

  const isDisabled = state === 'disabled';
  const isSelected = state === 'selected';
  const sizeStyle = SIZE_STYLE[size];
  const { backgroundColor, borderColor, contentColor, iconColor, isBold } =
    APPEARANCE[chipStyle][isSelected ? 'selected' : 'default'];

  const radiusClassName = shape === 'circle' ? 'rounded-full' : sizeStyle.squareRadius;
  // 라디오·체크박스로 바꿔 쓰면 선택 여부를 `aria-checked`로도 알려 줍니다.
  const isCheckable =
    pressableProps.accessibilityRole === 'radio' || pressableProps.accessibilityRole === 'checkbox';

  const containerClassName = [
    'flex-row items-center justify-center self-start',
    sizeStyle.container,
    radiusClassName,
    isDisabled ? 'opacity-40' : '',
    className ?? '',
  ].join(' ');

  return (
    <Pressable
      accessibilityRole="button"
      aria-selected={isSelected}
      aria-checked={isCheckable ? isSelected : undefined}
      aria-disabled={isDisabled}
      disabled={isDisabled}
      {...pressableProps}
      className={containerClassName}
      style={[{ backgroundColor }, style]}
    >
      {renderIcon(leftIcon, iconColor, CHIP_ICON_SIZE[size])}
      <Text
        numberOfLines={1}
        className={`text-center ${isBold ? sizeStyle.textBold : sizeStyle.textRegular}`}
        style={{ color: contentColor }}
      >
        {text}
      </Text>
      {renderIcon(rightIcon, iconColor, CHIP_ICON_SIZE[size])}
      {/* 테두리는 칩 크기에 들어가지 않게 안쪽에 겹쳐 그립니다. (Figma는 테두리를 안쪽에 그림) */}
      {borderColor ? (
        <View
          className={`absolute inset-0 border ${radiusClassName}`}
          style={{ borderColor, pointerEvents: 'none' }}
        />
      ) : null}
    </Pressable>
  );
};

/** 사이즈별 아이콘 자리 크기 (small 12 · medium 16 · large 20) */
export const CHIP_ICON_SIZE: Record<ChipSize, number> = {
  small: 12,
  medium: 16,
  large: 20,
};
