/**
 * LeaveReviewDialog - 후기를 쓰다 나갈 때 묻는 대화상자 (Figma 토대: WRT-02 후기 작성 / 2/6 방 정보 · 이탈 확인)
 *
 * @description 버튼이 세 개라서 두 버튼까지만 받는 공통 Dialog 대신 같은 모양으로 따로 그립니다.
 * 위에서부터 「계속 쓰기」, 「삭제하고 나가기」, 「저장하고 나가기」(주 버튼) 순서입니다.
 * 바깥을 누르거나 Android 뒤로 가기 버튼을 누르면 「계속 쓰기」와 같습니다.
 *
 * @example
 * <LeaveReviewDialog isOpen={isLeaveConfirmOpen} onContinue={handleContinue}
 *   onDiscard={handleDiscardAndLeave} onSave={handleSaveAndLeave} />
 */
import { Modal, Text, View } from 'react-native';

import { shadows } from '@/constants/shadows';
import { Button } from '@/shared/components/Button';

export type LeaveReviewDialogProps = {
  isOpen: boolean;
  onContinue: () => void;
  onDiscard: () => void;
  onSave: () => void;
};

export const LeaveReviewDialog = (props: LeaveReviewDialogProps) => {
  const { isOpen, onContinue, onDiscard, onSave } = props;

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      visible={isOpen}
      onRequestClose={onContinue}
    >
      <View className="flex-1 items-center justify-center bg-background-bgDim">
        <View
          accessibilityViewIsModal
          accessibilityRole="alert"
          className="w-[310px] gap-24 rounded-16 bg-background-white px-16 pb-16 pt-20"
          style={shadows.raised}
        >
          <Text className="typo-KR_Headline_20_B text-center text-text-01">쓰던 후기를 저장할까요?</Text>
          <View className="gap-8">
            <Button size="large" type="secondary" text="계속 쓰기" onPress={onContinue} className="w-full" />
            <Button
              size="large"
              type="secondary"
              text="삭제하고 나가기"
              onPress={onDiscard}
              className="w-full"
            />
            <Button size="large" type="primary" text="저장하고 나가기" onPress={onSave} className="w-full" />
          </View>
        </View>
      </View>
    </Modal>
  );
};
