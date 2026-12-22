/**
 * LeaveConfirmDialog - 하던 일을 그만두고 떠날지 묻는 대화상자
 *
 * @description useLeaveConfirm과 함께 씁니다. 「닫기」는 화면에 남고, 「그만두기」는 하려던 이동을 이어 갑니다.
 * 제목만 화면마다 다릅니다 (예: 「인증을 그만둘까요?」, 「가입을 그만둘까요?」).
 *
 * @example
 * <LeaveConfirmDialog
 *   isOpen={isLeaveConfirmOpen}
 *   title="가입을 그만둘까요?"
 *   onConfirm={handleConfirmLeave}
 *   onCancel={handleCancelLeave}
 * />
 */
import { Dialog } from './Dialog';

export type LeaveConfirmDialogProps = {
  isOpen: boolean;
  title: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export const LeaveConfirmDialog = (props: LeaveConfirmDialogProps) => {
  const { isOpen, title, onConfirm, onCancel } = props;

  return (
    <Dialog
      isOpen={isOpen}
      title={title}
      primary={{ text: '그만두기', onPress: onConfirm }}
      secondary={{ text: '닫기', onPress: onCancel }}
      onClose={onCancel}
    />
  );
};
