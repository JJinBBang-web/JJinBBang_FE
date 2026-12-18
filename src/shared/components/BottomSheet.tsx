/**
 * BottomSheet - 찐빵 ver.2 공통 바텀시트 (Figma: 03 Component/bottom sheet/atomic_bottom_sheet)
 *
 * @description 딤 위로 올라오는 모달 시트입니다. Figma의 세 조각을 다음과 같이 나눠 씁니다.
 * - type=drawer: 위쪽 손잡이. 항상 보이며, 손잡이·제목 영역을 아래로 끌면 닫힙니다.
 * - type=text: `title` / `subtitle`
 * - type=button: `footer`에 `BottomSheetButton`을 넣습니다. 다른 버튼 배치가 필요하면 `footer`에 직접 넣습니다.
 *
 * 높이는 내용에 맞춰지고 화면 높이의 80%를 넘지 않습니다. 넘치는 내용은 본문 안에서 스크롤됩니다.
 * 딤 누르기, 끌어내리기, 닫기 버튼, Android 뒤로 가기·웹 ESC는 모두 `onClose`를 부릅니다.
 * 본문(children)의 좌우 여백은 화면마다 달라 시트가 넣지 않습니다.
 *
 * - isOpen: 열림 여부. 닫을 때는 내려가는 애니메이션이 끝난 뒤 화면에서 사라집니다.
 * - hasCloseButton: 오른쪽 위 닫기(X) 표시 여부
 *
 * @example
 * <BottomSheet
 *   isOpen={isOpen}
 *   onClose={handleClose}
 *   title="타이틀"
 *   subtitle="서브타이틀"
 *   footer={<BottomSheetButton primary={{ text: '확인', onPress: handleConfirm }} />}
 * >
 *   <View className="px-16">...</View>
 * </BottomSheet>
 */
import type { ReactNode } from 'react';

import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBottomSheetMotion } from '@/shared/hooks/useBottomSheetMotion';
import { useKeyboardVisible } from '@/shared/hooks/useKeyboardVisible';

import { Button, type ButtonProps } from './Button';
import { Icon } from './Icon';

type BottomSheetHeaderProps = {
  title?: string;
  subtitle?: string;
  /** 있으면 오른쪽 위에 닫기(X)를 보여줍니다. */
  onPressClose?: () => void;
};

export type BottomSheetProps = Omit<BottomSheetHeaderProps, 'onPressClose'> & {
  isOpen: boolean;
  onClose: () => void;
  hasCloseButton?: boolean;
  children?: ReactNode;
  /** 스크롤되지 않고 아래에 고정되는 영역 (버튼) */
  footer?: ReactNode;
};

type SheetButton = Pick<ButtonProps, 'text' | 'onPress' | 'state'>;

export type BottomSheetButtonProps = {
  primary: SheetButton;
  secondary?: SheetButton;
};

/** 화면 높이 대비 시트 최대 높이 (Figma bottom sheet guide) */
const MAX_HEIGHT_RATIO = 0.8;

/** 위쪽 손잡이 (Figma type=drawer) */
const BottomSheetHandle = () => (
  <View className="h-[28px] items-center justify-center">
    <View className="h-[4px] w-[75px] rounded-full bg-surface-disabled" />
  </View>
);

/** 제목·부제목·닫기 버튼 (Figma type=text) */
const BottomSheetHeader = (props: BottomSheetHeaderProps) => {
  const { title, subtitle, onPressClose } = props;

  if (!title && !onPressClose) return null;

  return (
    <View className={`flex-row items-start gap-8 px-16 ${title ? 'py-10' : ''}`}>
      <View className="flex-1 gap-6">
        {title ? (
          <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-text-01">
            {title}
          </Text>
        ) : null}
        {subtitle ? <Text className="typo-KR_Body_14_R text-text-02">{subtitle}</Text> : null}
      </View>

      {onPressClose ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="닫기"
          hitSlop={10}
          onPress={onPressClose}
        >
          <Icon name="close" size={24} />
        </Pressable>
      ) : null}
    </View>
  );
};

/** 하단 버튼 (Figma type=button). secondary가 없으면 primary가 전체 너비를 씁니다. */
export const BottomSheetButton = (props: BottomSheetButtonProps) => {
  const { primary, secondary } = props;

  return (
    <View className="h-[96px] flex-row items-end gap-8 px-16 py-10">
      {secondary ? <Button {...secondary} type="secondary" className="flex-1" /> : null}
      <Button {...primary} type="primary" className="flex-1" />
    </View>
  );
};

export const BottomSheet = (props: BottomSheetProps) => {
  const { isOpen, onClose, title, subtitle, hasCloseButton = false, children, footer } = props;

  const { height: windowHeight } = useWindowDimensions();
  const { bottom: safeAreaBottom } = useSafeAreaInsets();
  const isKeyboardVisible = useKeyboardVisible();

  const maxHeight = windowHeight * MAX_HEIGHT_RATIO;
  const { isMounted, dimStyle, sheetStyle, dragHandlers } = useBottomSheetMotion({
    isOpen,
    onClose,
    hiddenOffset: maxHeight,
  });

  return (
    <Modal
      transparent
      statusBarTranslucent
      navigationBarTranslucent
      animationType="none"
      visible={isMounted}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'web' ? undefined : 'padding'}
        style={{ flex: 1, justifyContent: 'flex-end' }}
      >
        <Animated.View style={[StyleSheet.absoluteFill, dimStyle]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="바텀시트 닫기"
            className="flex-1 bg-background-bgDim"
            onPress={onClose}
          />
        </Animated.View>

        <Animated.View accessibilityViewIsModal style={[{ maxHeight, flexShrink: 1 }, sheetStyle]}>
          <View className="shrink overflow-hidden rounded-t-20 bg-background-white">
            {/* select-none: 웹에서 글자가 선택되면 끌기가 취소됩니다. */}
            <View {...dragHandlers} className="select-none">
              <BottomSheetHandle />
              <BottomSheetHeader
                title={title}
                subtitle={subtitle}
                onPressClose={hasCloseButton ? onClose : undefined}
              />
            </View>

            <ScrollView
              bounces={false}
              keyboardShouldPersistTaps="handled"
              style={{ flexGrow: 0, flexShrink: 1 }}
            >
              {children}
            </ScrollView>

            {footer}

            {/* 키보드가 올라오면 홈 인디케이터가 가려지므로 하단 여백을 없앱니다. */}
            <View style={{ height: isKeyboardVisible ? 0 : safeAreaBottom }} />
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};
