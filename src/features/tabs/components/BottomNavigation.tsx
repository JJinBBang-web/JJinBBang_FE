/**
 * BottomNavigation - 하단 고정 탭 바 (Figma: 03 Component/Navigation/Bottom navigation)
 *
 * @description 앱의 주요 화면(홈 · 관심 목록 · 리뷰 · 콘텐츠 · MY)으로 이동하는 탭 바입니다.
 * 현재 화면에 해당하는 탭 하나만 on, 나머지는 off로 표시합니다.
 * - active: 현재 화면의 탭 (Figma variant `active`)
 * - 하단 안전 영역(홈 인디케이터)만큼 아래 여백을 자동으로 둡니다.
 *
 * @example
 * <BottomNavigation active="home" onPressTab={(tab) => navigateTo(tab)} />
 */
import { View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { color } from '@/constants/colors';

import { TAB_ORDER, TabItem, type TabName } from './TabItem';

export type BottomNavigationProps = {
  active: TabName;
  onPressTab: (tab: TabName) => void;
};

export const BottomNavigation = (props: BottomNavigationProps) => {
  const { active, onPressTab } = props;
  const insets = useSafeAreaInsets();

  return (
    <View
      accessibilityRole="tablist"
      style={{
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: color.surface.white,
        borderTopWidth: 1,
        borderTopColor: color.divider['01'],
        paddingBottom: insets.bottom,
      }}
    >
      {TAB_ORDER.map((tab) => (
        <TabItem
          key={tab}
          tab={tab}
          state={tab === active ? 'on' : 'off'}
          onPress={() => onPressTab(tab)}
        />
      ))}
    </View>
  );
};
