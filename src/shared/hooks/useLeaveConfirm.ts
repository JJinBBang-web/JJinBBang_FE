/**
 * useLeaveConfirm - 화면을 떠나기 전에 한 번 묻는 훅
 *
 * @description shouldConfirm이 true인 동안 화면을 떠나는 모든 이동(앱 바 뒤로 가기, Android 뒤로 가기 버튼,
 * 웹 브라우저 뒤로 가기)을 멈추고 isConfirmOpen을 켭니다. 사용자가 떠나기로 하면 멈춰 둔 이동을 그대로 이어 갑니다.
 * iOS의 밀어서 뒤로 가기는 중간에 멈출 수 없어서, 묻는 동안에는 그 동작을 꺼 둡니다.
 * 할 일을 마치고 다음 화면으로 갈 때처럼 묻지 않고 떠나야 하면 leaveWithoutConfirm으로 이동합니다.
 *
 * @example
 * const leave = useLeaveConfirm(hasInput);
 * <Dialog
 *   isOpen={leave.isConfirmOpen}
 *   title="인증을 그만둘까요?"
 *   primary={{ text: '그만두기', onPress: leave.confirmLeave }}
 *   secondary={{ text: '닫기', onPress: leave.cancelLeave }}
 *   onClose={leave.cancelLeave}
 * />
 * leave.leaveWithoutConfirm(() => router.replace('/welcome'));
 */
import { useEffect, useRef, useState } from 'react';

import { useNavigation } from 'expo-router';

export const useLeaveConfirm = (shouldConfirm: boolean) => {
  const navigation = useNavigation();
  /** 멈춰 둔 이동. 그대로 다시 보내면 원래 하려던 이동이 일어납니다. */
  const [pendingAction, setPendingAction] = useState<Parameters<typeof navigation.dispatch>[0]>();
  /** 떠나기로 한 뒤 다시 보내는 이동까지 멈추지 않도록 표시합니다. */
  const isLeavingRef = useRef(false);

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !shouldConfirm });
    if (!shouldConfirm) return undefined;

    const unsubscribe = navigation.addListener('beforeRemove', (event) => {
      if (isLeavingRef.current) return;
      event.preventDefault();
      setPendingAction(event.data.action);
    });
    return unsubscribe;
  }, [navigation, shouldConfirm]);

  const confirmLeave = () => {
    if (!pendingAction) return;
    isLeavingRef.current = true;
    setPendingAction(undefined);
    navigation.dispatch(pendingAction);
  };

  const cancelLeave = () => setPendingAction(undefined);

  /** 묻지 않고 navigate(화면 이동 함수)를 실행합니다. */
  const leaveWithoutConfirm = (navigate: () => void) => {
    isLeavingRef.current = true;
    navigate();
  };

  return {
    isConfirmOpen: pendingAction !== undefined,
    confirmLeave,
    cancelLeave,
    leaveWithoutConfirm,
  };
};
