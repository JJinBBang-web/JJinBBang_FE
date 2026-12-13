/**
 * useFieldFocus - 입력 컴포넌트가 포커스를 받으면 '입력 중(selected)' 상태로 바꿔 주는 훅
 *
 * @description 오류·비활성처럼 화면에서 지정한 상태는 포커스를 받아도 그대로 둡니다.
 *
 * @example
 * const { fieldState, focusHandlers } = useFieldFocus({ state, onFocus, onBlur });
 * <TextInput {...focusHandlers} />
 */
import { useState } from 'react';

import type { TextInputProps } from 'react-native';

import type { FieldState } from '@/shared/components/FieldFrame';

type FieldFocusOptions = Pick<TextInputProps, 'onFocus' | 'onBlur'> & {
  state: FieldState;
};

export const useFieldFocus = (options: FieldFocusOptions) => {
  const { state, onFocus, onBlur } = options;

  const [isFocused, setIsFocused] = useState(false);
  const fieldState: FieldState = state === 'default' && isFocused ? 'selected' : state;

  const focusHandlers: Pick<TextInputProps, 'onFocus' | 'onBlur'> = {
    onFocus: (event) => {
      setIsFocused(true);
      onFocus?.(event);
    },
    onBlur: (event) => {
      setIsFocused(false);
      onBlur?.(event);
    },
  };

  return { fieldState, focusHandlers };
};
