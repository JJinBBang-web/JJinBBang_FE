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
import { type ReactNode, useEffect, useMemo, useState } from 'react';

import {
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  PanResponder,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { scheduleOnRN } from 'react-native-worklets';

import { Button, type ButtonProps } from './Button';
import { Icon } from './Icon';

export type BottomSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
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
const ANIMATION = { duration: 280, easing: Easing.out(Easing.cubic) };
/** 이 거리(px)나 속도(px/ms)를 넘겨 끌어내리면 닫습니다. */
const CLOSE_DRAG_DISTANCE = 80;
const CLOSE_DRAG_VELOCITY = 0.5;
/** 이 거리(px)보다 적게 움직이면 끌기가 아니라 누르기로 봅니다. */
const DRAG_START_DISTANCE = 4;

/** 시트 하단 버튼 (Figma atomic_bottom_sheet type=button). secondary가 없으면 primary가 전체 너비를 씁니다. */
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
  const { bottom: bottomInset } = useSafeAreaInsets();
  const maxHeight = windowHeight * MAX_HEIGHT_RATIO;

  // 닫히는 애니메이션이 보이도록 isOpen이 false가 된 뒤에도 잠시 남겨 둡니다.
  const [isMounted, setIsMounted] = useState(isOpen);
  const [isKeyboardVisible, setIsKeyboardVisible] = useState(false);
  const progress = useSharedValue(0);
  const dragY = useSharedValue(0);

  if (isOpen && !isMounted) setIsMounted(true);

  useEffect(() => {
    progress.set(
      withTiming(isOpen ? 1 : 0, ANIMATION, (isFinished) => {
        if (isFinished && !isOpen) scheduleOnRN(setIsMounted, false);
      }),
    );
  }, [isOpen, progress]);

  useEffect(() => {
    const showListener = Keyboard.addListener('keyboardDidShow', () => setIsKeyboardVisible(true));
    const hideListener = Keyboard.addListener('keyboardDidHide', () => setIsKeyboardVisible(false));
    return () => {
      showListener.remove();
      hideListener.remove();
    };
  }, []);

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dx, dy }) =>
          dy > DRAG_START_DISTANCE && dy > Math.abs(dx),
        onPanResponderMove: (_, { dy }) => dragY.set(Math.max(0, dy)),
        onPanResponderRelease: (_, { dy, vy }) => {
          dragY.set(withTiming(0, ANIMATION));
          if (dy > CLOSE_DRAG_DISTANCE || vy > CLOSE_DRAG_VELOCITY) onClose();
        },
        onPanResponderTerminate: () => dragY.set(withTiming(0, ANIMATION)),
      }),
    [dragY, onClose],
  );

  const dimStyle = useAnimatedStyle(() => ({ opacity: progress.get() }));
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - progress.get()) * maxHeight + dragY.get() }],
  }));

  const closeButton = hasCloseButton ? (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="닫기"
      hitSlop={10}
      onPress={onClose}
    >
      <Icon name="close" size={24} />
    </Pressable>
  ) : null;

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
            <View {...panResponder.panHandlers} className="select-none">
              <View className="h-[28px] items-center justify-center">
                <View className="h-[4px] w-[75px] rounded-full bg-surface-disabled" />
              </View>

              {title ? (
                <View className="flex-row items-start gap-8 px-16 py-10">
                  <View className="flex-1 gap-6">
                    <Text accessibilityRole="header" className="typo-KR_Headline_20_B text-text-01">
                      {title}
                    </Text>
                    {subtitle ? (
                      <Text className="typo-KR_Body_14_R text-text-02">{subtitle}</Text>
                    ) : null}
                  </View>
                  {closeButton}
                </View>
              ) : (
                <View className="items-end px-16">{closeButton}</View>
              )}
            </View>

            <ScrollView
              bounces={false}
              keyboardShouldPersistTaps="handled"
              style={{ flexGrow: 0, flexShrink: 1 }}
            >
              {children}
            </ScrollView>

            {footer}
            <View style={{ height: isKeyboardVisible ? 0 : bottomInset }} />
          </View>
        </Animated.View>
      </KeyboardAvoidingView>
    </Modal>
  );
};
