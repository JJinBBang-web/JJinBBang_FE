/**
 * useTermsAgreement - 약관 동의 상태 (화면정의서 ACC-02)
 *
 * @description 약관 네 개의 동의 여부를 관리합니다.
 * - 전체 동의는 네 개를 한꺼번에 켜고 끕니다. 하나라도 꺼져 있으면 누를 때 모두 켭니다.
 * - 필수 약관을 모두 동의해야 canStart가 true입니다. 선택 약관은 동의하지 않아도 가입할 수 있습니다.
 *
 * @example
 * const agreement = useTermsAgreement();
 * agreement.toggle('service');
 * agreement.agreements.marketing; // 가입 요청에 보낼 선택 약관 동의 여부
 */
import { useState } from 'react';

export type TermId = 'age' | 'service' | 'privacy' | 'marketing';

export type Term = {
  id: TermId;
  /** 약관 줄에 보이는 이름. 필수·선택 여부를 앞에 붙입니다. */
  label: string;
  isRequired: boolean;
  /** 전문 화면의 제목. 전문이 없는 항목(만 14세 이상)은 비워 둡니다. */
  detailTitle?: string;
};

export const TERMS: Term[] = [
  { id: 'age', label: '[필수] 만 14세 이상입니다', isRequired: true },
  { id: 'service', label: '[필수] 이용약관 동의', isRequired: true, detailTitle: '이용약관' },
  {
    id: 'privacy',
    label: '[필수] 개인정보 수집·이용 동의',
    isRequired: true,
    detailTitle: '개인정보 수집·이용',
  },
  {
    id: 'marketing',
    label: '[선택] 마케팅 정보 수신 동의',
    isRequired: false,
    detailTitle: '마케팅 정보 수신',
  },
];

const createAgreements = (isAgreed: boolean) =>
  Object.fromEntries(TERMS.map((term) => [term.id, isAgreed])) as Record<TermId, boolean>;

export const useTermsAgreement = () => {
  const [agreements, setAgreements] = useState(() => createAgreements(false));

  const agreedCount = TERMS.filter((term) => agreements[term.id]).length;
  const isAllAgreed = agreedCount === TERMS.length;

  const toggle = (id: TermId) => setAgreements((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleAll = () => setAgreements(createAgreements(!isAllAgreed));

  return {
    agreements,
    isAllAgreed,
    isPartiallyAgreed: agreedCount > 0 && !isAllAgreed,
    canStart: TERMS.every((term) => !term.isRequired || agreements[term.id]),
    toggle,
    toggleAll,
  };
};
