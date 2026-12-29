import { Tabs } from 'expo-router';

import { BottomNavigation } from '@/features/tabs/components/BottomNavigation';
import type { TabName } from '@/features/tabs/components/TabItem';

/** expo-router 라우트 이름 → 하단 내비게이션 탭 */
const ROUTE_TAB: Record<string, TabName> = {
  '(main)/index': 'home',
  '(main)/map': 'home',
  '(heartList)/heartList': 'wishlist',
  '(review)/review': 'review',
  '(content)/content': 'content',
  '(myPage)/myPage': 'my',
};

export default function TabLayout() {
  return (
    <Tabs
      backBehavior="history"
      screenOptions={{ headerShown: false }}
      tabBar={({ state, navigation }) => {
        const activeRoute = state.routes[state.index];

        const handlePressTab = (tab: TabName) => {
          const route = state.routes.find((item) => ROUTE_TAB[item.name] === tab);
          if (!route) return;

          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });
          if (route.key !== activeRoute.key && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        return (
          <BottomNavigation active={ROUTE_TAB[activeRoute.name] ?? 'home'} onPressTab={handlePressTab} />
        );
      }}
    >
      <Tabs.Screen name="(main)/index" />
      <Tabs.Screen name="(main)/map" />
      <Tabs.Screen name="(heartList)/heartList" />
      <Tabs.Screen name="(review)/review" />
      <Tabs.Screen name="(content)/content" />
      <Tabs.Screen name="(myPage)/myPage" />
    </Tabs>
  );
}
