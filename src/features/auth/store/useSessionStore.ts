/**
 * useSessionStore - 앱 전체에서 함께 보는 로그인 상태와 학교 인증 상태
 *
 * @description 로그인, 가입, 학교 인증 화면이 상태를 바꾸고, MY 같은 화면이 그 상태를 읽어 보여 줍니다.
 * - status: guest(로그인 전) / signingUp(카카오 로그인은 했지만 약관 동의 전) / member(가입 완료)
 * - schoolVerifyStatus: unverified(인증 전) / reviewing(합격증 확인 중) / verified(인증 완료)
 *
 * TODO: 카카오 로그인, 가입, 학교 인증 API를 연결하면 각 함수가 응답으로 상태를 채웁니다.
 *       앱을 껐다 켜도 로그인이 남도록 토큰 저장도 그때 넣습니다. 지금은 앱을 새로 열면 로그인 전으로 돌아갑니다.
 *
 * @example
 * const isMember = useSessionStore((state) => state.status === 'member');
 * const signIn = useSessionStore((state) => state.signIn);
 */
import { create } from 'zustand';

export type SessionStatus = 'guest' | 'signingUp' | 'member';
export type SchoolVerifyStatus = 'unverified' | 'reviewing' | 'verified';

type SessionState = {
  status: SessionStatus;
  schoolVerifyStatus: SchoolVerifyStatus;
  /** 인증을 마친 학교 이름 (예: 경상국립대). 인증 전에는 비어 있습니다. */
  schoolName?: string;
  /** 카카오 로그인에 성공했을 때. 처음 온 사람은 약관 동의를 마쳐야 회원이 됩니다. */
  signIn: (isNewUser: boolean) => void;
  /** 약관 동의를 마치고 가입했을 때 */
  completeSignUp: () => void;
  /** 로그아웃하거나 가입을 그만뒀을 때 */
  signOut: () => void;
  /** 합격증을 제출해 확인을 기다릴 때 */
  requestSchoolVerify: () => void;
  /** 웹메일 인증번호가 맞아 바로 인증이 끝났을 때 */
  completeSchoolVerify: (schoolName: string) => void;
};

const SIGNED_OUT = {
  status: 'guest',
  schoolVerifyStatus: 'unverified',
  schoolName: undefined,
} as const;

export const useSessionStore = create<SessionState>((set) => ({
  ...SIGNED_OUT,
  signIn: (isNewUser) => set({ status: isNewUser ? 'signingUp' : 'member' }),
  completeSignUp: () => set({ status: 'member' }),
  signOut: () => set(SIGNED_OUT),
  requestSchoolVerify: () => set({ schoolVerifyStatus: 'reviewing' }),
  completeSchoolVerify: (schoolName) => set({ schoolVerifyStatus: 'verified', schoolName }),
}));
