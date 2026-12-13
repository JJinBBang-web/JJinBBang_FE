/**
 * WebmailForm - 재학생 인증: 학교 웹메일과 인증번호 입력 (Figma: VRF-02 웹메일 인증)
 *
 * @description 인증번호 칸은 인증번호를 요청한 뒤에 나타납니다.
 * - codeError: mismatch(번호 다름) / expired(시간 초과) / resendLimit(오늘 재전송 횟수 초과)
 *
 * @example
 * <WebmailForm {...webmail} onPressApplyMail={handleOpenMailSite} />
 */
import { Text, View } from 'react-native';

import { PrivacyNotice } from '@/features/verify/components/PrivacyNotice';
import { VerifyCodeInput } from '@/features/verify/components/VerifyCodeInput';
import { TextField } from '@/shared/components/TextField';

export type CodeError = 'mismatch' | 'expired' | 'resendLimit';

type CodeSectionProps = {
  code: string;
  codeError?: CodeError;
  remainingSeconds: number;
  changeCode: (code: string) => void;
};

export type WebmailFormProps = CodeSectionProps & {
  email: string;
  isEmailInvalid: boolean;
  isCodeRequested: boolean;
  changeEmail: (email: string) => void;
  requestCode: () => void;
  onPressApplyMail: () => void;
};

const CODE_ERROR_MESSAGE: Record<CodeError, string> = {
  mismatch: '인증번호가 달라요. 다시 확인해 주세요',
  expired: '입력 시간이 지났어요. 인증번호를 다시 받아 주세요',
  resendLimit: '오늘은 더 받을 수 없어요. 내일 다시 시도해 주세요',
};

/** 161 → "02:41" */
const formatTime = (totalSeconds: number) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return [minutes, seconds].map((value) => String(value).padStart(2, '0')).join(':');
};

const CodeSection = (props: CodeSectionProps) => {
  const { code, codeError, remainingSeconds, changeCode } = props;

  return (
    <View className="gap-8">
      <Text className="typo-KR_Body_14_SB text-text-01">인증번호</Text>
      <View className="gap-4">
        <VerifyCodeInput
          value={code}
          onChange={changeCode}
          state={codeError === 'mismatch' ? 'error' : 'default'}
        />
        <Text className="typo-KR_Body_14_R text-text-02">
          {'남은 시간 '}
          <Text
            className={
              remainingSeconds > 0 ? 'typo-KR_Body_14_SB text-text-danger' : 'typo-KR_Body_14_R'
            }
          >
            {formatTime(remainingSeconds)}
          </Text>
        </Text>
        {codeError ? (
          <Text accessibilityLiveRegion="polite" className="typo-KR_Body_12_R text-text-danger">
            {CODE_ERROR_MESSAGE[codeError]}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

export const WebmailForm = (props: WebmailFormProps) => {
  const {
    email,
    isEmailInvalid,
    isCodeRequested,
    changeEmail,
    requestCode,
    onPressApplyMail,
    ...codeSectionProps
  } = props;

  return (
    <View className="gap-24">
      <View className="gap-8">
        <Text className="typo-KR_Body_14_SB text-text-01">학교 웹메일</Text>
        <View className="gap-4">
          <TextField
            accessibilityLabel="학교 웹메일"
            size="small"
            placeholder="학교 웹메일 주소"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            keyboardType="email-address"
            value={email}
            onChangeText={changeEmail}
            state={isEmailInvalid ? 'error' : 'default'}
            message={isEmailInvalid ? '이 학교의 웹메일이 아니에요' : undefined}
            button={{
              text: isCodeRequested ? '다시 받기' : '인증번호 받기',
              type: 'outline',
              state: email ? 'default' : 'disabled',
              onPress: requestCode,
            }}
          />
          {isEmailInvalid ? null : (
            <Text
              accessibilityRole="link"
              onPress={onPressApplyMail}
              className="typo-KR_Body_12_R self-start px-8 text-text-information underline"
            >
              웹메일이 없나요? 학교 메일 신청하기 ↗
            </Text>
          )}
        </View>
      </View>

      <View className="gap-12">
        {isCodeRequested ? <CodeSection {...codeSectionProps} /> : null}
        <PrivacyNotice text="메일이 안 오면 스팸함을 확인해 주세요" />
      </View>
    </View>
  );
};
