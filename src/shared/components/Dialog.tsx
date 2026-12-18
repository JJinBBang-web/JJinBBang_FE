/**
 * Dialog - 화면 중앙 팝업 (Figma: 03 Component/dialog/dialog)
 *
 * @description 긴급한 정보를 알리거나 결정을 받을 때 씁니다. 사용자가 버튼을 누를 때까지 남아 있으므로
 * 딤을 눌러도 닫히지 않습니다. 너비는 310 고정, 높이는 내용에 맞춰집니다. 겹쳐서 띄우지 않습니다.
 * - layout: 버튼 배치 horizontal / vertical
 * - primary: 확인 버튼
 * - secondary: 취소 버튼. 넘기지 않으면 확인 버튼만 보입니다 (Figma의 show left button)
 * - onClose: Android 뒤로 가기·웹 ESC를 눌렀을 때
 *
 * @example
 * <Dialog
 *   isOpen={isOpen}
 *   title="작성을 그만할까요?"
 *   description="작성 중인 내용은 저장되지 않아요."
 *   primary={{ text: '확인', onPress: handleConfirm }}
 *   secondary={{ text: '취소', onPress: handleCancel }}
 *   onClose={handleCancel}
 * />
 */
import { Modal, Text, View } from 'react-native';

import { shadows } from '@/constants/shadows';

import { Button, type ButtonProps } from './Button';

type DialogButton = Pick<ButtonProps, 'text' | 'onPress' | 'state'>;

export type DialogProps = {
  isOpen: boolean;
  title: string;
  description?: string;
  layout?: 'horizontal' | 'vertical';
  primary: DialogButton;
  secondary?: DialogButton;
  onClose?: () => void;
};

export const Dialog = (props: DialogProps) => {
  const {
    isOpen,
    title,
    description,
    layout = 'horizontal',
    primary,
    secondary,
    onClose,
  } = props;
  const isHorizontal = layout === 'horizontal';
  const buttonClassName = isHorizontal ? 'flex-1' : 'w-full';

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="fade"
      visible={isOpen}
      onRequestClose={onClose}
    >
      <View className="flex-1 items-center justify-center bg-background-bgDim">
        <View
          accessibilityViewIsModal
          accessibilityRole="alert"
          className="w-[310px] gap-24 rounded-16 bg-background-white px-16 pb-16 pt-20"
          style={shadows.raised}
        >
          <View className="gap-10">
            <Text className="typo-KR_Headline_20_B text-center text-text-01">{title}</Text>
            {description ? (
              <Text className="typo-KR_Body_16_R text-center text-text-02">{description}</Text>
            ) : null}
          </View>

          <View className={`gap-8 ${isHorizontal ? 'flex-row' : ''}`}>
            {secondary ? (
              <Button {...secondary} size="large" type="secondary" className={buttonClassName} />
            ) : null}
            <Button {...primary} size="large" type="primary" className={buttonClassName} />
          </View>
        </View>
      </View>
    </Modal>
  );
};
