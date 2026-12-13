/**
 * TextField - 한 줄 입력 (Figma: 03 Component/text fields/text field)
 *
 * @description 여러 줄 입력은 TextArea를 사용합니다.
 * - size: large(56) / small(48)
 * - state: 보통은 넘기지 않습니다. 입력 중(selected)과 입력 완료(filled)는 자동으로 처리되고,
 *          검사 결과나 사용 제한이 있을 때만 success / error / required / disabled / readonly를 넘깁니다.
 * - message: 입력란 아래 안내 문구. 색은 state를 따라갑니다.
 * - hasCount: 글자 수 표시. maxLength와 함께 사용합니다.
 * - rightIcon / time: 입력란 안 오른쪽에 놓이는 아이콘과 남은 시간
 * - button: 입력란 바깥 오른쪽 버튼 (예: 인증번호 재전송)
 * - 필드를 세로로 여러 개 놓을 때 간격은 12입니다.
 *
 * @example
 * <TextField label="휴대폰 번호" placeholder="010-0000-0000" value={phone} onChangeText={setPhone} />
 * <TextField value={email} state="error" message="이 학교의 웹메일이 아니에요"
 *   button={{ text: '재전송', onPress: handleResend }} />
 */
import { type ComponentProps, type ReactNode, useState } from 'react';

import { Text, TextInput, View } from 'react-native';

import { color } from '@/constants/colors';

import { Button, type ButtonProps } from './Button';
import {
  FIELD_BOX_STYLE,
  FIELD_PLACEHOLDER_COLOR,
  FieldFrame,
  type FieldState,
  getFocusedFieldState,
  isFieldEditable,
} from './FieldFrame';

export type TextFieldSize = 'large' | 'small';

export type TextFieldProps = Omit<
  ComponentProps<typeof TextInput>,
  'value' | 'editable' | 'multiline' | 'className' | 'style'
> & {
  value: string;
  size?: TextFieldSize;
  state?: FieldState;
  label?: string;
  message?: string;
  hasCount?: boolean;
  rightIcon?: ReactNode;
  /** 남은 시간 (예: "03:00") */
  time?: string;
  button?: Pick<ButtonProps, 'text' | 'onPress' | 'state'>;
};

const SIZE_STYLE = {
  large: { box: 'h-[56px] rounded-16', text: 'typo-KR_Body_16_R', buttonSize: 'xlarge' },
  small: { box: 'h-[48px] rounded-12', text: 'typo-KR_Body_14_R', buttonSize: 'large' },
} as const;

/** 입력란 옆 버튼은 Button의 기본 최소 너비보다 좁습니다. */
const SIDE_BUTTON_MIN_WIDTH = 80;

export const TextField = (props: TextFieldProps) => {
  const {
    value,
    size = 'large',
    state = 'default',
    label,
    message,
    hasCount = false,
    rightIcon,
    time,
    button,
    maxLength,
    onFocus,
    onBlur,
    ...inputProps
  } = props;

  const [isFocused, setIsFocused] = useState(false);
  const fieldState = getFocusedFieldState(state, isFocused);
  const sizeStyle = SIZE_STYLE[size];

  return (
    <FieldFrame
      state={fieldState}
      label={label}
      message={message}
      count={hasCount && maxLength ? { current: value.length, max: maxLength } : undefined}
    >
      <View className="flex-row gap-8">
        <View
          className={`flex-1 flex-row items-center gap-8 border px-16 ${sizeStyle.box} ${FIELD_BOX_STYLE[fieldState]}`}
        >
          <TextInput
            accessibilityLabel={label}
            accessibilityState={{ disabled: state === 'disabled' }}
            cursorColor={color.surface.primary}
            selectionColor={color.surface.primary}
            placeholderTextColor={FIELD_PLACEHOLDER_COLOR[fieldState]}
            {...inputProps}
            value={value}
            maxLength={maxLength}
            editable={isFieldEditable(state)}
            onFocus={(event) => {
              setIsFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              onBlur?.(event);
            }}
            className={`h-full min-w-0 flex-1 p-0 text-text-01 outline-none ${sizeStyle.text}`}
          />
          {rightIcon}
          {time ? <Text className="typo-KR_Body_12_R text-text-primary">{time}</Text> : null}
        </View>

        {button ? (
          <Button
            {...button}
            size={sizeStyle.buttonSize}
            style={{ minWidth: SIDE_BUTTON_MIN_WIDTH }}
          />
        ) : null}
      </View>
    </FieldFrame>
  );
};
