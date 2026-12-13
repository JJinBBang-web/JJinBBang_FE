/**
 * Toggle - 켜고 끄는 스위치 (Figma: 03 Component/toggle switch/toggle)
 *
 * @description 누르는 즉시 설정이 바뀌는 항목에 사용합니다.
 * - type: default(꺼짐) / selected(켜짐)
 * - size: large(51x31) / small(40x24)
 * - 모양은 기기에 맞춰 자동으로 바뀝니다. Android 시안은 한 가지 크기(40x20)뿐이라 size를 쓰지 않습니다.
 *
 * @example
 * <Toggle accessibilityLabel="알림 받기" type={isOn ? 'selected' : 'default'} onPress={handleToggle} />
 */
import { useEffect } from 'react';

import { Platform, Pressable, type PressableProps, View, type ViewStyle } from 'react-native';

import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { color, palette } from '@/constants/colors';

export type ToggleType = 'default' | 'selected';
export type ToggleSize = 'large' | 'small';

export type ToggleProps = Omit<PressableProps, 'children' | 'style' | 'className'> & {
  accessibilityLabel: string;
  type?: ToggleType;
  size?: ToggleSize;
};

type ToggleShape = {
  width: number;
  height: number;
  /** 손잡이가 움직이는 길 */
  track: Pick<ViewStyle, 'width' | 'height'>;
  knobSize: number;
  /** 손잡이의 왼쪽 위치 */
  knobLeft: Record<ToggleType, number>;
};

const IOS_SHAPE: Record<ToggleSize, ToggleShape> = {
  large: {
    width: 51,
    height: 31,
    track: { width: 51, height: 31 },
    knobSize: 28,
    knobLeft: { default: 1.5, selected: 21.5 },
  },
  small: {
    width: 40,
    height: 24,
    track: { width: 40, height: 24 },
    knobSize: 20,
    knobLeft: { default: 1.5, selected: 18.5 },
  },
};

const ANDROID_SHAPE: ToggleShape = {
  width: 40,
  height: 20,
  track: { width: 34, height: 14 },
  knobSize: 20,
  knobLeft: { default: 0, selected: 20 },
};

const isAndroid = Platform.OS === 'android';

const TRACK_STYLE: Record<ToggleType, string> = {
  default: 'bg-surface-graySubtle',
  selected: isAndroid ? 'bg-surface-primary opacity-50' : 'bg-surface-primary',
};

const KNOB_COLOR: Record<ToggleType, string> = {
  default: color.surface.white,
  selected: isAndroid ? color.surface.primary : color.surface.white,
};

const KNOB_SHADOW = `0px 2px 8px 0px ${palette.neutral.black20}`;
const ANIMATION = { duration: 200 };

export const Toggle = (props: ToggleProps) => {
  const { type = 'default', size = 'large', ...pressableProps } = props;

  const { width, height, track, knobSize, knobLeft } = isAndroid ? ANDROID_SHAPE : IOS_SHAPE[size];
  const knobX = useSharedValue(knobLeft[type]);

  useEffect(() => {
    knobX.set(withTiming(knobLeft[type], ANIMATION));
  }, [knobLeft, knobX, type]);

  const knobPosition = useAnimatedStyle(() => ({ transform: [{ translateX: knobX.get() }] }));

  return (
    <Pressable
      accessibilityRole="switch"
      aria-checked={type === 'selected'}
      hitSlop={10}
      {...pressableProps}
      className="justify-center self-start"
      style={{ width, height }}
    >
      <View className={`self-center rounded-full ${TRACK_STYLE[type]}`} style={track} />
      <Animated.View
        style={[
          {
            position: 'absolute',
            width: knobSize,
            height: knobSize,
            borderRadius: knobSize / 2,
            backgroundColor: KNOB_COLOR[type],
            boxShadow: KNOB_SHADOW,
          },
          knobPosition,
        ]}
      />
    </Pressable>
  );
};
