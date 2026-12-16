/**
 * ViewSwitchFab - 지도·리뷰 보기 전환 버튼 (Figma: viewSwitchFab)
 *
 * @description `view`가 바뀌면 글자가 위아래로 밀리며 전환됩니다 (300ms ease-out).
 * 스크롤할 때 숨기고 다시 보이는 동작은 화면에서 처리합니다.
 * - view: 버튼에 보이는 이동 대상. map(지도로 보기) / review(리뷰로 보기)
 *   리뷰 화면에서는 map, 지도 화면에서는 review를 넘깁니다.
 * - 누름(pressed)은 자동으로 처리됩니다.
 *
 * @example
 * <ViewSwitchFab view="map" onPress={handleShowMap} />
 */
import { Pressable, Text, View } from 'react-native';

import Animated, { Easing, useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { color, palette } from '@/constants/colors';
import { shadows } from '@/constants/shadows';
import { Icon } from '@/shared/components/Icon';

export type SwitchView = 'map' | 'review';

export type ViewSwitchFabProps = {
  view: SwitchView;
  onPress?: () => void;
};

const HEIGHT = 46;
const DURATION = 300;
const ICON_SIZE = 18;

const ITEMS = [
  { view: 'map', label: '지도로 보기', icon: 'map' },
  { view: 'review', label: '리뷰로 보기', icon: 'message' },
] as const;

export const ViewSwitchFab = (props: ViewSwitchFabProps) => {
  const { view, onPress } = props;
  const offset = view === 'map' ? 0 : -HEIGHT;

  const trackStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: withTiming(offset, { duration: DURATION, easing: Easing.out(Easing.ease) }) },
    ],
  }));

  return (
    <View className="self-start rounded-full" style={shadows.fab}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={view === 'map' ? '지도로 보기' : '리뷰로 보기'}
        onPress={onPress}
        className="w-[132px] overflow-hidden rounded-full"
        style={{ height: HEIGHT, backgroundColor: palette.neutral.black90 }}
      >
        {({ pressed }) => (
          <>
            <Animated.View style={trackStyle}>
              {ITEMS.map((item) => (
                <View
                  key={item.view}
                  className="flex-row items-center justify-center gap-6 pl-[18px] pr-20"
                  style={{ height: HEIGHT }}
                >
                  <Icon name={item.icon} size={ICON_SIZE} color={color.icon.icWhite} />
                  <Text
                    numberOfLines={1}
                    className="font-pretendard text-[15px] font-semibold leading-[22px] tracking-[0.14px] text-text-white"
                  >
                    {item.label}
                  </Text>
                </View>
              ))}
            </Animated.View>
            {pressed ? (
              <View
                className="absolute inset-0 bg-background-white"
                style={{ opacity: 0.12, pointerEvents: 'none' }}
              />
            ) : null}
          </>
        )}
      </Pressable>
    </View>
  );
};
