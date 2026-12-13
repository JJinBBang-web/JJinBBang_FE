/**
 * PressableSurface - 누르는 동안 살짝 어두워지는 영역 (Figma 목록 행·FAB의 state=pressed)
 *
 * @description 목록 행처럼 통째로 누르는 컴포넌트를 만들 때 바탕으로 사용합니다.
 * - pressedOpacity: 누를 때 덮는 검은색의 진하기. 기본 0.04
 * - className: 배치·배경·테두리·모서리를 모두 여기서 정합니다.
 *
 * @example
 * <PressableSurface accessibilityLabel="알림 설정" onPress={handlePress} className="flex-row p-16">
 *   <Text>알림 설정</Text>
 * </PressableSurface>
 */
import { type ReactNode, useState } from 'react';

import { Pressable, type PressableProps, StyleSheet, View } from 'react-native';

import { color } from '@/constants/colors';

export type PressableSurfaceProps = Omit<PressableProps, 'children'> & {
  children: ReactNode;
  pressedOpacity?: number;
  className?: string;
};

export const PressableSurface = (props: PressableSurfaceProps) => {
  const { children, pressedOpacity = 0.04, className = '', ...pressableProps } = props;

  const [isPressed, setIsPressed] = useState(false);

  return (
    <Pressable
      accessibilityRole="button"
      {...pressableProps}
      onPressIn={(event) => {
        setIsPressed(true);
        pressableProps.onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setIsPressed(false);
        pressableProps.onPressOut?.(event);
      }}
      className={`overflow-hidden ${className}`}
    >
      {children}
      {isPressed ? (
        <View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: color.surface.black, opacity: pressedOpacity },
          ]}
        />
      ) : null}
    </Pressable>
  );
};
