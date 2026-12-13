/**
 * FieldFrame - 입력 컴포넌트의 공통 틀: 라벨, 안내 문구, 글자 수 (Figma: 03 Component/text fields)
 *
 * @description TextField, TextArea처럼 같은 모양을 쓰는 입력 컴포넌트 안에서만 사용합니다.
 * 화면에서는 이 컴포넌트를 직접 쓰지 않습니다. 상태별 색은 이 파일에서만 관리합니다.
 *
 * @example
 * <FieldFrame state={state} label="이름" message="실명을 입력해 주세요">
 *   <View className={`rounded-16 border px-16 ${FIELD_BOX_STYLE[state]}`}>...</View>
 * </FieldFrame>
 */
import type { ReactNode } from 'react';

import { Text, View } from 'react-native';

import { color } from '@/constants/colors';

/**
 * - default: 기본 / selected: 입력 중 / success: 확인됨
 * - error: 잘못 입력함 / required: 필수인데 비어 있음
 * - disabled: 사용할 수 없음 / readonly: 읽기 전용
 */
export type FieldState =
  | 'default'
  | 'selected'
  | 'success'
  | 'error'
  | 'required'
  | 'disabled'
  | 'readonly';

export type FieldCount = {
  current: number;
  max: number;
};

export type FieldFrameProps = {
  state: FieldState;
  label?: string;
  message?: string;
  count?: FieldCount;
  children: ReactNode;
};

/** 입력 상자의 배경과 테두리 */
export const FIELD_BOX_STYLE: Record<FieldState, string> = {
  default: 'border-divider-02 bg-surface-white',
  selected: 'border-border-primary bg-surface-white',
  success: 'border-border-information bg-surface-white',
  error: 'border-border-danger bg-surface-white',
  required: 'border-border-danger bg-surface-white',
  disabled: 'border-divider-02 bg-surface-white',
  readonly: 'border-surface-graySubtle bg-surface-graySubtle',
};

export const FIELD_PLACEHOLDER_COLOR: Record<FieldState, string> = {
  default: color.text['02'],
  selected: color.text['02'],
  success: color.text['02'],
  error: color.text['02'],
  required: color.text['03'],
  disabled: color.text['03'],
  readonly: color.text['03'],
};

const MESSAGE_COLOR: Record<FieldState, string> = {
  default: 'text-text-02',
  selected: 'text-text-primary',
  success: 'text-text-information',
  error: 'text-text-danger',
  required: 'text-text-danger',
  disabled: 'text-text-02',
  readonly: 'text-text-02',
};

/** 입력할 수 있는 기본 상태에서 포커스를 받았을 때만 '입력 중'으로 바꿉니다. */
export const getFocusedFieldState = (state: FieldState, isFocused: boolean): FieldState =>
  state === 'default' && isFocused ? 'selected' : state;

export const isFieldEditable = (state: FieldState) => state !== 'disabled' && state !== 'readonly';

const FieldCountText = (props: FieldCount) => {
  const { current, max } = props;

  return (
    <Text className="typo-KR_Body_12_R text-text-02">
      <Text className="typo-KR_Body_12_SB">{current.toLocaleString()}</Text>
      {` / ${max.toLocaleString()}자`}
    </Text>
  );
};

export const FieldFrame = (props: FieldFrameProps) => {
  const { state, label, message, count, children } = props;

  return (
    <View className={`gap-2 ${state === 'disabled' ? 'opacity-40' : ''}`}>
      <View className="gap-8">
        {label ? <Text className="typo-KR_Body_14_R text-text-01">{label}</Text> : null}
        {children}
      </View>

      {message || count ? (
        <View className="flex-row gap-12 px-8">
          <Text
            accessibilityLiveRegion="polite"
            className={`typo-KR_Body_12_R flex-1 ${MESSAGE_COLOR[state]}`}
          >
            {message}
          </Text>
          {count ? <FieldCountText {...count} /> : null}
        </View>
      ) : null}
    </View>
  );
};
