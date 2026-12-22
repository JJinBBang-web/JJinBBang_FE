/**
 * AmountInputSheet - 금액을 숫자로 직접 넣는 바텀시트 (Figma: 리뷰작성_A_09 금액 입력_보증금 직접입력)
 *
 * @description 다이얼로 고르기 어려운 금액(예: 2,050만 원)을 키패드로 넣습니다.
 * - 열리면 입력 칸에 바로 커서가 가고 숫자 키패드가 올라옵니다.
 * - 숫자만 받고, 세 자리마다 쉼표를 찍어 보여 줍니다. 단위는 만원입니다.
 * - 비어 있으면 [완료]가 꺼집니다. 닫기(X)·딤·뒤로 가기는 넣은 값을 버리고 닫습니다.
 *
 * @example
 * <AmountInputSheet
 *   isOpen={isOpen}
 *   title="보증금 직접 입력"
 *   text={text}
 *   onChangeText={handleChangeText}
 *   onSubmit={handleSubmit}
 *   onClose={handleClose}
 * />
 */
import { Text, TextInput, View } from 'react-native';

import { color } from '@/constants/colors';
import { BottomSheet, BottomSheetButton } from '@/shared/components/BottomSheet';

export type AmountInputSheetProps = {
  isOpen: boolean;
  /** 시트 제목. 예) 「보증금 직접 입력」 */
  title: string;
  /** 입력 칸의 숫자 글자 (쉼표 없이) */
  text: string;
  onChangeText: (text: string) => void;
  onSubmit: () => void;
  onClose: () => void;
};

const formatDigits = (digits: string) =>
  digits === '' ? '' : Number(digits).toLocaleString('ko-KR');

export const AmountInputSheet = (props: AmountInputSheetProps) => {
  const { isOpen, title, text, onChangeText, onSubmit, onClose } = props;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      hasCloseButton
      footer={
        <BottomSheetButton
          primary={{ text: '완료', state: text === '' ? 'disabled' : 'default', onPress: onSubmit }}
        />
      }
    >
      <View className="px-20">
        <View className="h-[64px] flex-row items-center gap-8 rounded-10 border-2 border-border-primary bg-background-white px-16">
          <TextInput
            autoFocus
            accessibilityLabel={`${title}, 만원 단위`}
            keyboardType="number-pad"
            inputMode="numeric"
            returnKeyType="done"
            cursorColor={color.surface.primary}
            selectionColor={color.surface.primary}
            value={formatDigits(text)}
            onChangeText={(input) => onChangeText(input.replace(/[^0-9]/g, ''))}
            onSubmitEditing={text === '' ? undefined : onSubmit}
            className="typo-KR_Headline_40_B h-full min-w-0 flex-1 p-0 text-text-01 outline-none"
          />
          <Text className="typo-KR_Body_14_R text-text-03">만원</Text>
        </View>
      </View>
    </BottomSheet>
  );
};
