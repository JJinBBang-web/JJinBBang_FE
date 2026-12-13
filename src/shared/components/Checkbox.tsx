/**
 * Checkbox - 체크박스 (Figma: 03 Component/checkbox/check_box, Checkbox with label)
 *
 * @description 여러 개를 고르거나 동의 여부를 받을 때 사용합니다. 하나만 고를 때는 Radio를 사용합니다.
 * - type: circle(원 안의 체크) / check_mark(체크만)
 * - state: default / selected / disabled
 * - label: 있으면 글자까지 누를 수 있습니다. 없으면 accessibilityLabel을 꼭 넘깁니다.
 * - size: large(24) / small(20)
 * - weight: 글자 굵기 regular / semibold
 *
 * @example
 * <Checkbox label="전체 동의" weight="semibold" state={isAgreed ? 'selected' : 'default'} onPress={handleToggle} />
 * <Checkbox type="check_mark" size="small" label="익명으로 작성" state="selected" onPress={handleToggle} />
 */
import { Pressable, type PressableProps, Text, View } from 'react-native';

import { color } from '@/constants/colors';

import { Icon } from './Icon';

export type CheckboxType = 'circle' | 'check_mark';
export type CheckboxState = 'default' | 'selected' | 'disabled';
export type CheckboxSize = 'large' | 'small';
export type CheckboxWeight = 'regular' | 'semibold';

export type CheckboxProps = Omit<PressableProps, 'children' | 'disabled' | 'style' | 'className'> & {
  type?: CheckboxType;
  state?: CheckboxState;
  label?: string;
  size?: CheckboxSize;
  weight?: CheckboxWeight;
};

type CheckboxMarkProps = Required<Pick<CheckboxProps, 'type' | 'state' | 'size'>>;

const SIZE_STYLE = {
  large: { gap: 'gap-8', box: 'h-24 w-24', checkSize: 21 },
  small: { gap: 'gap-4', box: 'h-20 w-20', checkSize: 17.5 },
} as const;

const LABEL_STYLE: Record<CheckboxSize, Record<CheckboxWeight, string>> = {
  large: { regular: 'typo-KR_Body_16_R', semibold: 'typo-KR_Body_16_SB' },
  small: { regular: 'typo-KR_Body_14_R', semibold: 'typo-KR_Body_14_SB' },
};

const CIRCLE_STYLE: Record<CheckboxState, string> = {
  default: 'border border-border-inactive3 bg-surface-white',
  selected: 'bg-surface-primary',
  disabled: 'bg-surface-disabled',
};

const CHECK_COLOR: Record<CheckboxType, Record<CheckboxState, string>> = {
  circle: {
    default: color.icon.icGray,
    selected: color.icon.icWhite,
    disabled: color.icon.icWhite,
  },
  check_mark: {
    default: color.icon.icGray,
    selected: color.icon.icPrimary,
    disabled: color.icon.icDisabled,
  },
};

const CheckboxMark = (props: CheckboxMarkProps) => {
  const { type, state, size } = props;
  const { box, checkSize } = SIZE_STYLE[size];

  return (
    <View
      className={`items-center justify-center rounded-full ${box} ${type === 'circle' ? CIRCLE_STYLE[state] : ''}`}
    >
      <Icon name="check" size={checkSize} color={CHECK_COLOR[type][state]} />
    </View>
  );
};

export const Checkbox = (props: CheckboxProps) => {
  const {
    type = 'circle',
    state = 'default',
    label,
    size = 'large',
    weight = 'regular',
    ...pressableProps
  } = props;

  const isDisabled = state === 'disabled';

  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      aria-checked={state === 'selected'}
      aria-disabled={isDisabled}
      hitSlop={10}
      {...pressableProps}
      disabled={isDisabled}
      className={`flex-row items-center self-start ${SIZE_STYLE[size].gap}`}
    >
      <CheckboxMark type={type} state={state} size={size} />
      {label ? (
        <Text
          className={`shrink ${LABEL_STYLE[size][weight]} ${isDisabled ? 'text-text-04' : 'text-text-01'}`}
        >
          {label}
        </Text>
      ) : null}
    </Pressable>
  );
};
