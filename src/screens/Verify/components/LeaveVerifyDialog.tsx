/**
 * LeaveVerifyDialog - 학교 인증을 그만둘지 묻는 대화상자 (화면정의서 VRF-01 신청 중 이탈)
 *
 * @description 입력한 내용이 있는 채로 학교 인증 화면을 떠나려 할 때 띄웁니다.
 * 「닫기」는 화면에 남고, 「그만두기」는 하려던 이동을 이어 갑니다.
 *
 * @example
 * <LeaveVerifyDialog isOpen={isLeaveConfirmOpen} onConfirm={handleConfirmLeave} onCancel={handleCancelLeave} />
 */
import { Dialog } from '@/shared/components/Dialog';

export type LeaveVerifyDialogProps = {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export const LeaveVerifyDialog = (props: LeaveVerifyDialogProps) => {
  const { isOpen, onConfirm, onCancel } = props;

  return (
    <Dialog
      isOpen={isOpen}
      title="인증을 그만둘까요?"
      primary={{ text: '그만두기', onPress: onConfirm }}
      secondary={{ text: '닫기', onPress: onCancel }}
      onClose={onCancel}
    />
  );
};
