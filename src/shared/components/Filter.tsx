/**
 * Filter - 찐빵 ver.2 필터 (Figma: 03 Component/filter/Filter)
 *
 * @description 조건을 걸어 매물 목록이나 지도를 좁힐 때 쓰는 필터 버튼입니다. 관심목록·지도 상단의 필터 바와,
 * 필터 바텀시트 안의 옵션 선택에 씁니다. props 이름과 값은 Figma variant 이름을 따릅니다.
 * - type
 *   - dropdown: 조건을 고르러 바텀시트를 여는 버튼. 글자 + 화살표(chevron). 기본
 *   - chip: 바텀시트 안의 옵션 하나. 글자만. (같은 이름의 `Chip` 컴포넌트와는 다른, 필터 전용 모양입니다.)
 *   - icon: 전체 필터를 여는 깔때기 아이콘 버튼. 글자 없음
 * - size: small(높이 32, 글자 14) / medium(높이 36, 글자 16). 기본 small. icon은 32×32 / 36×36 정사각형
 * - state
 *   - default: 조건 없음 (흰 배경 + 회색 테두리)
 *   - active: 누르는 중 · 바텀시트가 열려 있음 (옅은 주황 배경 + 주황 테두리)
 *   - selected: 조건이 적용됨 · 옵션이 선택됨 (흰 배경 + 주황 테두리)
 *   누르는 동안은 `state`와 상관없이 active로 보입니다. 바텀시트가 열려 있는 동안 active로 두려면 `state="active"`를 넘기세요.
 * - label: 글자. dropdown · chip은 필수. icon은 글자로 안 보이고 스크린리더 안내로만 쓰입니다.(기본 "필터")
 * - Figma에 비활성(disabled) variant가 없어서 `disabled`는 받지 않습니다.
 * - className: 바깥 배치(여백 등)만 조절합니다. 필터는 글자 폭만큼만 차지합니다(`self-start`).
 *
 * 여러 개를 나란히 놓을 때 Figma 예시의 간격은 8입니다. (필터 바 · 바텀시트 옵션 모두. 간격은 쓰는 쪽에서 정합니다.)
 *
 * @example
 * <Filter type="icon" onPress={openAllFilters} />
 * <Filter label="월세 40만원 이하" state="selected" onPress={openPriceSheet} />
 * <Filter label="보증금" state={isSheetOpen ? 'active' : 'default'} size="medium" onPress={openDepositSheet} />
 * <Filter type="chip" label="#남향" state={isChosen ? 'selected' : 'default'} onPress={toggleOption} />
 */
import { useState } from 'react';

import {
  Pressable,
  type PressableProps,
  type StyleProp,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type FilterSize = 'small' | 'medium';
export type FilterType = 'dropdown' | 'chip' | 'icon';
export type FilterState = 'default' | 'active' | 'selected';

type FilterBaseProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  size?: FilterSize;
  /** 기본 default. 누르는 동안은 자동으로 active로 보입니다. */
  state?: FilterState;
  /** 바깥 여백 등 배치용 클래스 (예: "mr-8"). 색·크기는 바꾸지 않습니다. */
  className?: string;
  style?: StyleProp<ViewStyle>;
};

type FilterLabelProps = {
  type?: 'dropdown' | 'chip';
  label: string;
};

type FilterIconProps = {
  type: 'icon';
  /** 글자로 보이지는 않고 스크린리더 안내로만 쓰입니다. 기본 "필터" */
  label?: string;
};

export type FilterProps = FilterBaseProps & (FilterLabelProps | FilterIconProps);

type Appearance = {
  backgroundColor: string;
  borderColor: string;
  /** 글자 색. dropdown과 chip은 기본(default)일 때만 다릅니다. */
  dropdownTextColor: string;
  chipTextColor: string;
  iconColor: string;
  /** active · selected는 글자가 SemiBold가 됩니다. */
  isBold: boolean;
};

const APPEARANCE: Record<FilterState, Appearance> = {
  default: {
    backgroundColor: color.surface.white,
    borderColor: color.border.disabled,
    dropdownTextColor: color.text['01'],
    chipTextColor: color.text['02'],
    iconColor: color.icon.icDefault,
    isBold: false,
  },
  active: {
    backgroundColor: color.surface.primarySubtler,
    borderColor: color.border.primary,
    dropdownTextColor: color.text.primary,
    chipTextColor: color.text.primary,
    iconColor: color.icon.icPrimary,
    isBold: true,
  },
  selected: {
    backgroundColor: color.surface.white,
    borderColor: color.border.primary,
    dropdownTextColor: color.text.primary,
    chipTextColor: color.text.primary,
    iconColor: color.icon.icPrimary,
    isBold: true,
  },
};

/**
 * 사이즈별 레이아웃 (Tailwind 클래스, 값은 src/constants 토큰에서 옴)
 * - 높이는 고정(32 · 36)이고 글자는 가운데에 놓습니다.
 * - icon 타입은 정사각형이고 깔때기 아이콘 크기는 18 · 20입니다.
 */
const SIZE_STYLE = {
  small: {
    container: 'h-[32px] gap-2 px-10',
    square: 'size-[32px]',
    textRegular: 'typo-KR_Body_14_R',
    textBold: 'typo-KR_Body_14_SB',
    iconSize: 18,
  },
  medium: {
    container: 'h-[36px] gap-4 px-12',
    square: 'size-[36px]',
    textRegular: 'typo-KR_Body_16_R',
    textBold: 'typo-KR_Body_16_SB',
    iconSize: 20,
  },
} as const;

/** 화살표(chevron) 자리 크기. 크기와 상관없이 16입니다. */
const CHEVRON_SIZE = 16;

export const Filter = (props: FilterProps) => {
  const {
    type = 'dropdown',
    label,
    size = 'small',
    state = 'default',
    className,
    style,
    ...pressableProps
  } = props;

  const [isPressed, setIsPressed] = useState(false);
  const sizeStyle = SIZE_STYLE[size];
  const visualState: FilterState = isPressed ? 'active' : state;
  const { backgroundColor, borderColor, dropdownTextColor, chipTextColor, iconColor, isBold } =
    APPEARANCE[visualState];

  const isIconType = type === 'icon';
  const textColor = type === 'chip' ? chipTextColor : dropdownTextColor;

  const containerClassName = [
    'flex-row items-center justify-center self-start rounded-8',
    isIconType ? sizeStyle.square : sizeStyle.container,
    className ?? '',
  ].join(' ');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isIconType ? (label ?? '필터') : undefined}
      aria-selected={state === 'selected'}
      {...pressableProps}
      onPressIn={(event) => {
        setIsPressed(true);
        pressableProps.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setIsPressed(false);
        pressableProps.onPressOut?.(event);
      }}
      className={containerClassName}
      style={[{ backgroundColor }, style]}
    >
      {isIconType ? (
        <Icon name="filter" size={sizeStyle.iconSize} color={iconColor} />
      ) : (
        <Text
          numberOfLines={1}
          className={isBold ? sizeStyle.textBold : sizeStyle.textRegular}
          style={{ color: textColor }}
        >
          {label}
        </Text>
      )}
      {type === 'dropdown' ? (
        <Icon
          name={visualState === 'active' ? 'chevron-up-16' : 'chevron-down-16'}
          size={CHEVRON_SIZE}
          color={visualState === 'default' ? color.icon.icDefault : color.icon.icPrimary}
        />
      ) : null}
      {/* 테두리는 크기에 들어가지 않게 안쪽에 겹쳐 그립니다. (Figma는 테두리를 안쪽에 그림) */}
      <View
        className="absolute inset-0 rounded-8 border"
        style={{ borderColor, pointerEvents: 'none' }}
      />
    </Pressable>
  );
};
