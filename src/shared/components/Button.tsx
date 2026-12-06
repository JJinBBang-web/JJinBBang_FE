/**
 * Button - 찐빵 ver.2 공통 버튼 (Figma: 03 Component/button/Button)
 *
 * @description props 이름과 값은 Figma variant 이름을 그대로 사용합니다.
 * - size: xlarge(56) / large(48) / medium(32) / small(24)
 * - type: primary / secondary / primary-line / outline / destructive-primary / destructive-secondary / kakao
 * - state: 보통은 넘기지 않습니다. 누름(pressed)·호버(hover, 웹)는 자동으로 처리되고,
 *          비활성은 `state="disabled"`로 지정합니다. 문서·스토리에서 특정 상태를 고정해 보여줄 때만 다른 값을 넘깁니다.
 * - leftIcon / rightIcon: 아이콘 노드 또는 현재 글자색을 받아 아이콘을 그리는 함수
 *
 * @example
 * <Button size="large" type="primary" text="후기 쓰기" onPress={handlePress} />
 * <Button size="medium" type="primary-line" text="더보기" rightIcon={(c) => <ChevronRight color={c} />} />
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
import { radius } from '@/constants/radius';
import { spacing } from '@/constants/spacing';
import { typography } from '@/constants/typography';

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
  style?: StyleProp<ViewStyle>;
};

type VisualState = Exclude<ButtonState, 'disabled'>;

type Appearance = {
  backgroundColor: string;
  borderColor?: string;
  contentColor: string;
};

const DISABLED_OPACITY = 0.4;

const SIZE_STYLE = {
  xlarge: {
    height: 56,
    minWidth: 100,
    paddingHorizontal: spacing.spacing16,
    gap: spacing.spacing04,
    borderRadius: radius.radius10,
    text: typography.KR_Body_16_SB,
    iconSize: 24,
  },
  large: {
    height: 48,
    minWidth: 90,
    paddingHorizontal: spacing.spacing16,
    gap: spacing.spacing04,
    borderRadius: radius.radius10,
    text: typography.KR_Body_16_SB,
    iconSize: 20,
  },
  medium: {
    height: 32,
    minWidth: 60,
    paddingHorizontal: spacing.spacing08,
    gap: spacing.spacing04,
    borderRadius: radius.radius08,
    text: typography.KR_Body_12_SB,
    iconSize: 16,
  },
  small: {
    height: 24,
    minWidth: 50,
    paddingHorizontal: spacing.spacing08,
    gap: spacing.spacing02,
    borderRadius: radius.radius08,
    text: typography.KR_Body_12_SB,
    iconSize: 16,
  },
} as const;

/** 카카오 로그인 버튼은 카카오 가이드의 radius 12를 씁니다. */
const KAKAO_RADIUS = radius.radius12;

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
    style,
    ...pressableProps
  } = props;

  const [isHovered, setIsHovered] = useState(false);
  const isDisabled = state === 'disabled';
  const sizeStyle = SIZE_STYLE[size];

  const getVisualState = (isPressed: boolean): VisualState => {
    if (state && state !== 'disabled') return state;
    if (isPressed) return 'pressed';
    if (isHovered) return 'hover';
    return 'default';
  };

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
      style={({ pressed }) => {
        const appearance = APPEARANCE[type][getVisualState(pressed)];

        return [
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            height: sizeStyle.height,
            minWidth: sizeStyle.minWidth,
            paddingHorizontal: sizeStyle.paddingHorizontal,
            gap: sizeStyle.gap,
            borderRadius: type === 'kakao' ? KAKAO_RADIUS : sizeStyle.borderRadius,
            backgroundColor: appearance.backgroundColor,
          },
          appearance.borderColor && { borderWidth: 1, borderColor: appearance.borderColor },
          isDisabled && { opacity: DISABLED_OPACITY },
          style,
        ];
      }}
    >
      {({ pressed }) => {
        const { contentColor } = APPEARANCE[type][getVisualState(pressed)];

        return (
          <>
            {renderIcon(leftIcon, contentColor)}
            <Text numberOfLines={1} style={[sizeStyle.text, { color: contentColor, textAlign: 'center', flexShrink: 1 }]}>
              {text}
            </Text>
            {renderIcon(rightIcon, contentColor)}
          </>
        );
      }}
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
