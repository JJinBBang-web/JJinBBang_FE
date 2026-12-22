/**
 * useLeaveConfirm - 화면을 떠나기 전에 한 번 묻는 훅
 *
 * @description shouldConfirm이 true인 동안 화면을 떠나는 이동(앱 바 뒤로 가기, Android 뒤로 가기 버튼, router 이동)을
 * 멈추고 isConfirmOpen을 켭니다. 사용자가 떠나기로 하면 멈춰 둔 이동을 그대로 이어 갑니다.
 * iOS의 밀어서 뒤로 가기는 중간에 멈출 수 없어서, 묻는 동안에는 그 동작을 꺼 둡니다.
 * 웹 브라우저의 뒤로 가기 버튼은 React Navigation이 멈추지 못해서 묻지 않고 떠납니다.
 * - leaveWithoutConfirm: 할 일을 마치고 다음 화면으로 갈 때처럼, 묻지 않고 떠납니다.
 * - askBeforeLeave: 닫기(X) 버튼처럼 화면이 직접 떠나려 할 때, 먼저 묻고 떠나기로 하면 navigate를 실행합니다.
 * - options.onBack: 뒤로 가기를 화면 안에서 처리할 때 넘깁니다. (예: 여러 단계 화면에서 이전 단계로)
 *   true를 돌려주면 뒤로 가기를 처리한 것으로 보고 묻지 않습니다. false면 평소처럼 묻습니다.
 *
 * @example
 * const leave = useLeaveConfirm(hasInput);
 * <LeaveConfirmDialog
 *   isOpen={leave.isConfirmOpen}
 *   title="인증을 그만둘까요?"
 *   onConfirm={leave.confirmLeave}
 *   onCancel={leave.cancelLeave}
 * />
 * leave.leaveWithoutConfirm(() => router.replace('/welcome'));
 * leave.askBeforeLeave(() => router.back());
 * useLeaveConfirm(true, { onBack: () => goToPreviousStep() });
 */
import { useEffect, useRef, useState } from 'react';

import { useNavigation } from 'expo-router';

export type LeaveConfirmOptions = {
  onBack?: () => boolean;
};

/** 뒤로 가기에 해당하는 이동 (앱 바·Android 뒤로 가기는 GO_BACK, 스택에서 빼는 이동은 POP) */
const BACK_ACTION_TYPES = ['GO_BACK', 'POP'];

export const useLeaveConfirm = (shouldConfirm: boolean, options: LeaveConfirmOptions = {}) => {
  const { onBack } = options;
  const navigation = useNavigation();
  /** 사용자가 떠나기로 하면 실행할 이동. 비어 있으면 묻고 있지 않은 상태입니다. */
  const [pendingLeave, setPendingLeave] = useState<() => void>();
  /** 떠나기로 한 뒤 다시 보내는 이동까지 멈추지 않도록 표시합니다. */
  const isLeavingRef = useRef(false);

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !shouldConfirm });
    if (!shouldConfirm) return undefined;

    const unsubscribe = navigation.addListener('beforeRemove', (event) => {
      if (isLeavingRef.current) return;
      event.preventDefault();

      const { action } = event.data;
      if (BACK_ACTION_TYPES.includes(action.type) && onBack?.()) return;
      setPendingLeave(() => () => navigation.dispatch(action));
    });
    return unsubscribe;
  }, [navigation, shouldConfirm, onBack]);

  const confirmLeave = () => {
    if (!pendingLeave) return;
    isLeavingRef.current = true;
    setPendingLeave(undefined);
    pendingLeave();
  };

  const cancelLeave = () => setPendingLeave(undefined);

  /** 묻지 않고 navigate(화면 이동 함수)를 실행합니다. */
  const leaveWithoutConfirm = (navigate: () => void) => {
    isLeavingRef.current = true;
    navigate();
  };

  /** 먼저 묻고, 떠나기로 하면 navigate를 실행합니다. 물을 필요가 없으면 바로 실행합니다. */
  const askBeforeLeave = (navigate: () => void) => {
    if (!shouldConfirm) {
      leaveWithoutConfirm(navigate);
      return;
    }
    setPendingLeave(() => navigate);
  };

  return {
    isConfirmOpen: pendingLeave !== undefined,
    confirmLeave,
    cancelLeave,
    leaveWithoutConfirm,
    askBeforeLeave,
  };
};
