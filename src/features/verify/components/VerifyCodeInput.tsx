/**
 * VerifyCodeInput - 인증번호 입력 칸 (Figma: codeInputCell)
 *
 * @description 보이는 칸은 그림일 뿐이고, 그 위에 덮인 투명한 입력란 하나가 글자를 받습니다.
 * 그래서 붙여넣기, 지우기, 문자 인증번호 자동 완성이 그대로 동작합니다.
 * - state: default / error
 *
 * @example
 * <VerifyCodeInput value={code} onChange={setCode} state={isWrongCode ? 'error' : 'default'} />
 */
import { useState } from 'react';

import { Text, TextInput, View } from 'react-native';

export type VerifyCodeInputProps = {
  value: string;
  onChange: (value: string) => void;
  state?: 'default' | 'error';
};

type CodeCellProps = {
  digit?: string;
  state: CodeCellState;
};

type CodeCellState = 'default' | 'focused' | 'error';

export const VERIFY_CODE_LENGTH = 6;

const CELL_STYLE: Record<CodeCellState, string> = {
  default: 'border border-border-inactive3',
  focused: 'border-[1.5px] border-border-primary bg-surface-white',
  error: 'border-[1.5px] border-border-danger',
};

const CodeCell = (props: CodeCellProps) => {
  const { digit, state } = props;

  return (
    <View
      className={`h-[56px] flex-1 items-center justify-center rounded-12 ${CELL_STYLE[state]}`}
    >
      {state === 'focused' ? (
        <View className="h-20 w-[1.5px] bg-surface-primary" />
      ) : (
        <Text className="typo-KR_Headline_20_B text-text-01">{digit}</Text>
      )}
    </View>
  );
};

export const VerifyCodeInput = (props: VerifyCodeInputProps) => {
  const { value, onChange, state = 'default' } = props;

  const [isFocused, setIsFocused] = useState(false);

  const getCellState = (index: number): CodeCellState => {
    if (state === 'error') return 'error';
    if (isFocused && index === value.length) return 'focused';
    return 'default';
  };

  const handleChangeText = (text: string) => {
    const digits = text.replace(/\D/g, '');
    onChange(digits.slice(0, VERIFY_CODE_LENGTH));
  };

  return (
    <View>
      <View className="flex-row gap-8">
        {Array.from({ length: VERIFY_CODE_LENGTH }, (_, index) => (
          <CodeCell key={index} digit={value[index]} state={getCellState(index)} />
        ))}
      </View>

      <TextInput
        accessibilityLabel={`인증번호 ${VERIFY_CODE_LENGTH}자리`}
        autoComplete="one-time-code"
        caretHidden
        keyboardType="number-pad"
        value={value}
        onBlur={() => setIsFocused(false)}
        onChangeText={handleChangeText}
        onFocus={() => setIsFocused(true)}
        className="absolute h-full w-full opacity-0"
      />
    </View>
  );
};
