/**
 * Button - 찐빵 ver.2 공통 버튼 (Figma: 03 Component/button/Button)
 *
 * @description props 이름과 값은 Figma variant 이름을 그대로 사용합니다.
 * - size: xlarge(56) / large(48) / medium(32) / small(24)
 * - type: primary / secondary / primary-line / outline / destructive-primary / destructive-secondary / kakao
 * - state: 보통은 넘기지 않습니다. 누름(pressed)·호버(hover, 웹)는 자동으로 처리되고,
 *          비활성은 `state="disabled"`로 지정합니다. 문서·스토리에서 특정 상태를 고정해 보여줄 때만 다른 값을 넘깁니다.
 * - leftIcon / rightIcon: 아이콘 노드 또는 현재 글자색을 받아 아이콘을 그리는 함수
 * - className: 버튼 바깥 배치(너비, 여백)만 조절합니다.
 *
 * @example
 * <Button size="large" type="primary" text="후기 쓰기" onPress={handlePress} />
 * <Button size="medium" type="primary-line" text="더보기" rightIcon={(c) => <ChevronRight color={c} />} />
 * <Button text="다음" className="w-full" />
 */
import { type ReactNode, useState } from 'react';

import {
  Pressable,
  type PressableProps,
  type StyleProp,
  Text,
  type ViewStyle,
} from 'react-native';

import { buttonColor, color, kakaoColor } from '@/constants/colors';

export type ButtonSize = 'xlarge' | 'large' | 'medium' | 'small';
export type ButtonType =
  | 'primary'
  | 'secondary'
  | 'primary-line'
  | 'outline'
  | 'destructive-primary'
  | 'destructive-secondary'
  | 'kakao';
export type ButtonState = 'default' | 'hover' | 'pressed' | 'disabled';

type ButtonIcon = ReactNode | ((contentColor: string) => ReactNode);

export type ButtonProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  text: string;
  size?: ButtonSize;
  type?: ButtonType;
  state?: ButtonState;
  leftIcon?: ButtonIcon;
  rightIcon?: ButtonIcon;
  /** 바깥 여백·너비 등 배치용 클래스 (예: "w-full mt-16"). 색·높이는 바꾸지 않습니다. */
  className?: string;
  style?: StyleProp<ViewStyle>;
};

type VisualState = Exclude<ButtonState, 'disabled'>;

type Appearance = {
  backgroundColor: string;
  borderColor?: string;
  contentColor: string;
};

/**
 * 사이즈별 레이아웃 (Tailwind 클래스, 값은 src/constants 토큰에서 옴)
 * - 높이·최소 너비는 토큰에 없는 버튼 전용 값이라 임의값([56px])으로 둡니다.
 */
const SIZE_STYLE = {
  xlarge: {
    container: 'h-[56px] min-w-[100px] gap-4 px-16',
    radius: 'rounded-10',
    text: 'typo-KR_Body_16_SB',
    iconSize: 24,
  },
  large: {
    container: 'h-[48px] min-w-[90px] gap-4 px-16',
    radius: 'rounded-10',
    text: 'typo-KR_Body_16_SB',
    iconSize: 20,
  },
  medium: {
    container: 'h-[32px] min-w-[60px] gap-4 px-8',
    radius: 'rounded-8',
    text: 'typo-KR_Body_12_SB',
    iconSize: 16,
  },
  small: {
    container: 'h-[24px] min-w-[50px] gap-2 px-8',
    radius: 'rounded-8',
    text: 'typo-KR_Body_12_SB',
    iconSize: 16,
  },
} as const;

/** 카카오 로그인 버튼은 카카오 가이드의 radius 12를 씁니다. */
const KAKAO_RADIUS = 'rounded-12';

const APPEARANCE: Record<ButtonType, Record<VisualState, Appearance>> = {
  primary: {
    default: { backgroundColor: buttonColor.primaryFill, contentColor: color.text.white },
    hover: { backgroundColor: buttonColor.primaryHover, contentColor: color.text.white },
    pressed: { backgroundColor: buttonColor.primaryPressed, contentColor: color.text.white },
  },
  secondary: {
    default: { backgroundColor: buttonColor.secondaryFill, contentColor: color.text['01'] },
    hover: { backgroundColor: buttonColor.secondaryHover, contentColor: color.text['01'] },
    pressed: { backgroundColor: buttonColor.secondaryPressed, contentColor: color.text['01'] },
  },
  'primary-line': {
    default: {
      backgroundColor: buttonColor.primaryLineForeground,
      borderColor: buttonColor.primaryLineDefault,
      contentColor: buttonColor.primaryLineDefault,
    },
    hover: {
      backgroundColor: buttonColor.primaryLineForeground,
      borderColor: buttonColor.primaryLineHover,
      contentColor: buttonColor.primaryLineHover,
    },
    pressed: {
      backgroundColor: buttonColor.primaryLineForeground,
      borderColor: buttonColor.primaryLineBorderPressed,
      contentColor: buttonColor.primaryLineBorderPressed,
    },
  },
  outline: {
    default: {
      backgroundColor: buttonColor.primaryLineForeground,
      borderColor: color.border.inactive3,
      contentColor: color.text['01'],
    },
    hover: {
      backgroundColor: color.background.graySubtler,
      borderColor: color.border.inactive3,
      contentColor: color.text['01'],
    },
    pressed: {
      backgroundColor: buttonColor.secondaryFill,
      borderColor: color.border.inactive3,
      contentColor: color.text['01'],
    },
  },
  'destructive-primary': {
    default: {
      backgroundColor: buttonColor.destructivePrimaryDefault,
      contentColor: buttonColor.destructiveSecondaryDefault,
    },
    hover: {
      backgroundColor: buttonColor.destructivePrimaryHover,
      contentColor: buttonColor.destructiveSecondaryHover,
    },
    pressed: {
      backgroundColor: buttonColor.destructivePrimaryPressed,
      contentColor: buttonColor.destructiveSecondaryPressed,
    },
  },
  'destructive-secondary': {
    default: { backgroundColor: buttonColor.destructiveSecondaryDefault, contentColor: color.text.white },
    hover: { backgroundColor: buttonColor.destructiveSecondaryHover, contentColor: color.text.white },
    pressed: { backgroundColor: buttonColor.destructiveSecondaryPressed, contentColor: color.text.white },
  },
  kakao: {
    default: { backgroundColor: kakaoColor.container, contentColor: kakaoColor.label },
    hover: { backgroundColor: kakaoColor.containerHover, contentColor: kakaoColor.label },
    pressed: { backgroundColor: kakaoColor.containerPressed, contentColor: kakaoColor.label },
  },
};

const renderIcon = (icon: ButtonIcon | undefined, contentColor: string) =>
  typeof icon === 'function' ? icon(contentColor) : icon;

export const Button = (props: ButtonProps) => {
  const {
    text,
    size = 'xlarge',
    type = 'primary',
    state,
    leftIcon,
    rightIcon,
    className,
    style,
    ...pressableProps
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const isDisabled = state === 'disabled';
  const sizeStyle = SIZE_STYLE[size];

  const getVisualState = (): VisualState => {
    if (state && state !== 'disabled') return state;
    if (isPressed) return 'pressed';
    if (isHovered) return 'hover';
    return 'default';
  };

  const { backgroundColor, borderColor, contentColor } = APPEARANCE[type][getVisualState()];

  const containerClassName = [
    'flex-row items-center justify-center overflow-hidden',
    sizeStyle.container,
    type === 'kakao' ? KAKAO_RADIUS : sizeStyle.radius,
    borderColor ? 'border' : '',
    isDisabled ? 'opacity-40' : '',
    className ?? '',
  ].join(' ');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      disabled={isDisabled}
      {...pressableProps}
      onHoverIn={(event) => {
        setIsHovered(true);
        pressableProps.onHoverIn?.(event);
      }}
      onHoverOut={(event) => {
        setIsHovered(false);
        pressableProps.onHoverOut?.(event);
      }}
      onPressIn={(event) => {
        setIsPressed(true);
        pressableProps.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setIsPressed(false);
        pressableProps.onPressOut?.(event);
      }}
      className={containerClassName}
      style={[{ backgroundColor, borderColor }, style]}
    >
      {renderIcon(leftIcon, contentColor)}
      <Text
        numberOfLines={1}
        className={`shrink text-center ${sizeStyle.text}`}
        style={{ color: contentColor }}
      >
        {text}
      </Text>
      {renderIcon(rightIcon, contentColor)}
    </Pressable>
  );
};

/** 사이즈별 아이콘 크기 (xlarge 24 · large 20 · medium/small 16) */
export const BUTTON_ICON_SIZE: Record<ButtonSize, number> = {
  xlarge: SIZE_STYLE.xlarge.iconSize,
  large: SIZE_STYLE.large.iconSize,
  medium: SIZE_STYLE.medium.iconSize,
  small: SIZE_STYLE.small.iconSize,
};
