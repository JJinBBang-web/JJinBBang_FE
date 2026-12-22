/**
 * LeaveSignupDialog - 가입을 그만둘지 묻는 대화상자 (화면정의서 ACC-02 뒤로 → 가입 중단)
 *
 * @description 약관 동의 화면에서 뒤로 가려 할 때 띄웁니다.
 * 「닫기」는 화면에 남고, 「그만두기」는 가입을 멈추고 하려던 이동을 이어 갑니다.
 *
 * @example
 * <LeaveSignupDialog isOpen={isLeaveConfirmOpen} onConfirm={handleConfirmLeave} onCancel={handleCancelLeave} />
 */
import { Dialog } from '@/shared/components/Dialog';

export type LeaveSignupDialogProps = {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export const LeaveSignupDialog = (props: LeaveSignupDialogProps) => {
  const { isOpen, onConfirm, onCancel } = props;

  return (
    <Dialog
      isOpen={isOpen}
      title="가입을 그만둘까요?"
      primary={{ text: '그만두기', onPress: onConfirm }}
      secondary={{ text: '닫기', onPress: onCancel }}
      onClose={onCancel}
    />
  );
};
