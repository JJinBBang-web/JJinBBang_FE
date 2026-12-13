/**
 * useBottomSheetMotion - BottomSheet의 열림·닫힘 애니메이션과 끌어내려 닫기를 맡는 훅
 *
 * @description 화면에 그리는 일은 BottomSheet가 하고, 이 훅은 움직임에 필요한 값만 돌려줍니다.
 * - isMounted: 시트를 그려야 하는지 여부. 닫히는 애니메이션이 끝난 뒤에 false가 됩니다.
 * - dimStyle / sheetStyle: 딤과 시트에 넣을 애니메이션 스타일
 * - dragHandlers: 끌 수 있는 영역(손잡이·제목)에 펼쳐 넣을 핸들러
 *
 * @example
 * const { isMounted, dimStyle, sheetStyle, dragHandlers } = useBottomSheetMotion({
 *   isOpen,
 *   onClose,
 *   hiddenOffset: maxHeight,
 * });
 */
import { useEffect, useMemo, useState } from 'react';

import { PanResponder } from 'react-native';

import { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

type BottomSheetMotionOptions = {
  isOpen: boolean;
  onClose: () => void;
  /** 닫혔을 때 시트를 아래로 내려 둘 거리(px). 시트 높이보다 커야 완전히 숨습니다. */
  hiddenOffset: number;
};

const ANIMATION = { duration: 280, easing: Easing.out(Easing.cubic) };

/** 이 거리(px)보다 적게 움직이면 끌기가 아니라 누르기로 봅니다. */
const DRAG_START_DISTANCE = 4;
/** 이 거리(px)나 속도(px/ms)를 넘겨 끌어내리면 닫습니다. */
const CLOSE_DRAG_DISTANCE = 80;
const CLOSE_DRAG_VELOCITY = 0.5;

export const useBottomSheetMotion = (options: BottomSheetMotionOptions) => {
  const { isOpen, onClose, hiddenOffset } = options;

  const [isMounted, setIsMounted] = useState(isOpen);
  /** 0 = 닫힘, 1 = 열림 */
  const openProgress = useSharedValue(0);
  /** 손가락을 따라 내려온 거리(px) */
  const dragOffset = useSharedValue(0);

  if (isOpen && !isMounted) setIsMounted(true);

  useEffect(() => {
    if (isOpen) {
      openProgress.set(withTiming(1, ANIMATION));
      return;
    }
    openProgress.set(
      withTiming(0, ANIMATION, (isFinished) => {
        if (isFinished) scheduleOnRN(setIsMounted, false);
      }),
    );
  }, [isOpen, openProgress]);

  const { panHandlers: dragHandlers } = useMemo(() => {
    const returnToOpenPosition = () => dragOffset.set(withTiming(0, ANIMATION));

    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        dy > DRAG_START_DISTANCE && dy > Math.abs(dx),
      onPanResponderMove: (_, { dy }) => dragOffset.set(Math.max(0, dy)),
      onPanResponderRelease: (_, { dy, vy }) => {
        returnToOpenPosition();
        if (dy > CLOSE_DRAG_DISTANCE || vy > CLOSE_DRAG_VELOCITY) onClose();
      },
      onPanResponderTerminate: returnToOpenPosition,
    });
  }, [dragOffset, onClose]);

  const dimStyle = useAnimatedStyle(() => ({ opacity: openProgress.get() }));
  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (1 - openProgress.get()) * hiddenOffset + dragOffset.get() }],
  }));

  return { isMounted, dimStyle, sheetStyle, dragHandlers };
};
