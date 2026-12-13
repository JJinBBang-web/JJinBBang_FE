/**
 * TextArea - 여러 줄 입력 (Figma: 03 Component/text fields/text area)
 *
 * @description 한 줄 입력은 TextField를 사용합니다.
 * - size: large(최소 높이 100) / small(최소 높이 90). 앱에서는 내용이 길어지면 함께 늘어납니다.
 * - state: 보통은 넘기지 않습니다. 입력 중(selected)과 입력 완료(filled)는 자동으로 처리되고,
 *          검사 결과나 사용 제한이 있을 때만 success / error / required / disabled / readonly를 넘깁니다.
 * - message: 입력란 아래 안내 문구. 색은 state를 따라갑니다.
 * - hasCount: 글자 수 표시. maxLength와 함께 사용합니다.
 *
 * @example
 * <TextArea size="small" placeholder="후기를 남겨 주세요" value={review} onChangeText={setReview}
 *   maxLength={1000} hasCount />
 */
import type { ComponentProps } from 'react';

import { TextInput } from 'react-native';

import { color } from '@/constants/colors';
import { useFieldFocus } from '@/shared/hooks/useFieldFocus';

import {
  FIELD_BOX_STYLE,
  FIELD_PLACEHOLDER_COLOR,
  FieldFrame,
  type FieldState,
  isFieldEditable,
} from './FieldFrame';

export type TextAreaSize = 'large' | 'small';

export type TextAreaProps = Omit<
  ComponentProps<typeof TextInput>,
  'value' | 'editable' | 'multiline' | 'className' | 'style'
> & {
  value: string;
  size?: TextAreaSize;
  state?: FieldState;
  label?: string;
  message?: string;
  hasCount?: boolean;
};

const SIZE_STYLE: Record<TextAreaSize, string> = {
  large: 'min-h-[100px] rounded-16 py-[14px] typo-KR_Body_16_R',
  small: 'min-h-[90px] rounded-12 py-10 typo-KR_Body_14_R',
};

export const TextArea = (props: TextAreaProps) => {
  const {
    value,
    size = 'large',
    state = 'default',
    label,
    message,
    hasCount = false,
    maxLength,
    onFocus,
    onBlur,
    ...inputProps
  } = props;

  const { fieldState, focusHandlers } = useFieldFocus({ state, onFocus, onBlur });

  return (
    <FieldFrame
      state={fieldState}
      label={label}
      message={message}
      count={hasCount && maxLength ? { current: value.length, max: maxLength } : undefined}
    >
      <TextInput
        accessibilityLabel={label}
        accessibilityState={{ disabled: state === 'disabled' }}
        cursorColor={color.surface.primary}
        selectionColor={color.surface.primary}
        placeholderTextColor={FIELD_PLACEHOLDER_COLOR[fieldState]}
        textAlignVertical="top"
        {...inputProps}
        {...focusHandlers}
        multiline
        value={value}
        maxLength={maxLength}
        editable={isFieldEditable(state)}
        className={`border px-16 text-text-01 outline-none ${SIZE_STYLE[size]} ${FIELD_BOX_STYLE[fieldState]}`}
      />
    </FieldFrame>
  );
};
