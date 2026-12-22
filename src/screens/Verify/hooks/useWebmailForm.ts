/**
 * useWebmailForm - 재학생 인증(학교 웹메일) 입력 상태
 *
 * @description 메일 주소 검사, 인증번호 요청 여부, 남은 시간을 관리합니다.
 * 메일 주소를 고치면 이전 인증번호는 쓸 수 없으므로 요청 전 상태로 돌아갑니다.
 *
 * @example
 * const webmail = useWebmailForm();
 * <WebmailForm {...webmail} onPressApplyMail={handleOpenMailSite} />
 */
import { useState } from 'react';

import { VERIFY_CODE_LENGTH } from '@/features/verify/components/VerifyCodeInput';
import { useCountdown } from '@/shared/hooks/useCountdown';

const CODE_LIFETIME_SECONDS = 180;

// TODO: 학교별 도메인 목록이 정해지면 그 목록으로 검사합니다. 지금은 v1과 같은 기준입니다.
const SCHOOL_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.ac\.kr$/;

export const useWebmailForm = () => {
  const [email, setEmail] = useState('');
  const [isEmailInvalid, setIsEmailInvalid] = useState(false);
  const [isCodeRequested, setIsCodeRequested] = useState(false);
  const [code, setCode] = useState('');
  const { remainingSeconds, start: startCountdown } = useCountdown(CODE_LIFETIME_SECONDS);

  const isExpired = isCodeRequested && remainingSeconds === 0;

  const changeEmail = (nextEmail: string) => {
    setEmail(nextEmail.trim());
    setIsEmailInvalid(false);
    setIsCodeRequested(false);
    setCode('');
  };

  const requestCode = () => {
    if (!SCHOOL_EMAIL_PATTERN.test(email)) {
      setIsEmailInvalid(true);
      return;
    }
    // TODO: 인증번호 발송 API를 연결하고, 발송에 성공했을 때만 아래를 실행합니다.
    setCode('');
    setIsCodeRequested(true);
    startCountdown();
  };

  return {
    email,
    isEmailInvalid,
    isCodeRequested,
    code,
    codeError: isExpired ? ('expired' as const) : undefined,
    remainingSeconds,
    /** 화면을 떠날 때 물어볼 만큼 입력한 내용이 있는지 */
    hasInput: email !== '',
    canSubmit: isCodeRequested && !isExpired && code.length === VERIFY_CODE_LENGTH,
    changeEmail,
    changeCode: setCode,
    requestCode,
  };
};
