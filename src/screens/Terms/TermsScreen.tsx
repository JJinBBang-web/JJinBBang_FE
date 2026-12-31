/**
 * TermsScreen - 약관 동의 화면 (Figma: 홈 (비로그인)_03 약관 동의, 화면정의서 ACC-02)
 *
 * @description 처음 카카오 로그인한 사람이 가입에 필요한 약관에 동의하는 화면입니다.
 * 필수 약관 세 개에 모두 동의해야 「시작하기」가 켜지고, 누르면 가입 완료 화면으로 넘어갑니다.
 * 뒤로 가려 하면 가입을 그만둘지 한 번 묻고, 그만두면 로그인 전 상태로 돌아갑니다.
 *
 * 아직 연결하지 않은 것
 * - 가입 API(처리 중·실패 상태 포함): 아래 TODO 자리에 연결합니다.
 */
import { useState } from 'react';

import { ScrollView, Text, View } from 'react-native';

import { router } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { TermsRow } from '@/features/auth/components/TermsRow';
import { useSessionStore } from '@/features/auth/store/useSessionStore';
import { AppBar } from '@/shared/components/AppBar';
import { BottomCTA } from '@/shared/components/BottomCTA';
import { LeaveConfirmDialog } from '@/shared/components/LeaveConfirmDialog';
import { useLeaveConfirm } from '@/shared/hooks/useLeaveConfirm';

import { TermsDetailModal } from './components/TermsDetailModal';
import { type Term, TERMS, useTermsAgreement } from './hooks/useTermsAgreement';

export const TermsScreen = () => {
  const insets = useSafeAreaInsets();
  const {
    agreements,
    isAllAgreed,
    isPartiallyAgreed,
    canStart,
    toggle,
    toggleAll: handleToggleAll,
  } = useTermsAgreement();
  const [openedTerm, setOpenedTerm] = useState<Term>();
  const completeSignUp = useSessionStore((state) => state.completeSignUp);
  const signOut = useSessionStore((state) => state.signOut);
  const {
    isConfirmOpen: isLeaveConfirmOpen,
    confirmLeave,
    cancelLeave: handleCancelLeave,
    leaveWithoutConfirm,
  } = useLeaveConfirm(true);

  /** 주소로 바로 들어와 돌아갈 화면이 없으면 홈으로 갑니다. */
  const handleBack = () => (router.canGoBack() ? router.back() : router.replace('/'));
  const handleCloseDetail = () => setOpenedTerm(undefined);

  const handleStart = () => {
    // TODO: 가입 API(선택 약관 동의 여부 포함)를 연결하고, 성공했을 때만 넘어갑니다.
    // 처리 중에는 버튼을 막고, 실패하면 「가입하지 못했어요. 잠시 뒤 다시 시도해 주세요」를 보여 줍니다.
    completeSignUp();
    leaveWithoutConfirm(() => router.replace('/welcome'));
  };

  const handleConfirmLeave = () => {
    signOut();
    confirmLeave();
  };

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: insets.top }}>
      <AppBar depth="2+" titleAlign="center" title="약관 동의" onPressBack={handleBack} />

      <ScrollView>
        <View className="gap-12 px-16 pb-24 pt-24">
          <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-text-01">
            {'찐빵 이용을 위해\n약관에 동의해주세요'}
          </Text>

          <View className="mt-24 gap-12">
            <TermsRow
              type="all"
              label="전체 동의하기"
              isAgreed={isAllAgreed}
              isPartiallyAgreed={isPartiallyAgreed}
              onToggle={handleToggleAll}
            />
            {TERMS.map((term) => (
              <TermsRow
                key={term.id}
                type="item"
                label={term.label}
                isAgreed={agreements[term.id]}
                onToggle={() => toggle(term.id)}
                onPressDetail={term.detailTitle ? () => setOpenedTerm(term) : undefined}
              />
            ))}
          </View>
        </View>
      </ScrollView>

      <BottomCTA
        primary={{
          text: '시작하기',
          state: canStart ? 'default' : 'disabled',
          onPress: handleStart,
        }}
      />

      <TermsDetailModal
        isOpen={openedTerm !== undefined}
        title={openedTerm?.detailTitle ?? ''}
        onClose={handleCloseDetail}
      />
      <LeaveConfirmDialog
        isOpen={isLeaveConfirmOpen}
        title="가입을 그만둘까요?"
        onConfirm={handleConfirmLeave}
        onCancel={handleCancelLeave}
      />
    </View>
  );
};
