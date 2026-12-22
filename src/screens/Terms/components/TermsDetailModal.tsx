/**
 * TermsDetailModal - 약관 전문을 보여주는 전체 화면 (화면정의서 ACC-02 약관 「보기」)
 *
 * @description 약관 동의 화면 위에 덮어서 열고, 닫으면 아래 화면의 동의 상태가 그대로 남아 있습니다.
 * 왼쪽 위 X로 닫고, Android 뒤로 가기 버튼으로도 닫힙니다.
 *
 * @example
 * <TermsDetailModal isOpen={isDetailOpen} title="이용약관" onClose={handleCloseDetail} />
 */
import { Modal, ScrollView, Text, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppBar, AppBarIconAction } from '@/shared/components/AppBar';

export type TermsDetailModalProps = {
  isOpen: boolean;
  /** 약관 이름 (예: 이용약관) */
  title: string;
  onClose: () => void;
};

// TODO: 약관 원문이 확정되면 약관별 본문으로 바꿉니다. 지금은 Figma의 자리 표시 문구입니다.
const PLACEHOLDER_BODY =
  '제1조 (목적)\n이 약관은 찐빵 서비스 이용에 관한 조건과 절차를 정해요.\n\n' +
  '제2조 (정의)\n약관 본문이 이 자리에 들어가요.\n\n' +
  '제3조 (약관의 효력)\n약관 본문이 이 자리에 들어가요.';

export const TermsDetailModal = (props: TermsDetailModalProps) => {
  const { isOpen, title, onClose } = props;
  const insets = useSafeAreaInsets();

  return (
    <Modal visible={isOpen} animationType="slide" onRequestClose={onClose}>
      <View className="flex-1 bg-background-white" style={{ paddingTop: insets.top }}>
        <AppBar
          depth="2+"
          titleAlign="center"
          title={title}
          leading={<AppBarIconAction icon="close" accessibilityLabel="닫기" onPress={onClose} />}
        />
        <ScrollView contentContainerStyle={{ paddingBottom: insets.bottom + 24 }}>
          <Text className="typo-KR_Body_14_R px-16 pt-16 text-text-02">{PLACEHOLDER_BODY}</Text>
        </ScrollView>
      </View>
    </Modal>
  );
};
