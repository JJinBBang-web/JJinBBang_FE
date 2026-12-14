/**
 * AppBar - 상단 앱 바 (Figma: 03 Component/Navigation/App bar)
 *
 * @description 높이 56 · 좌우 여백 16의 상단 바입니다. 슬롯 세 개로 구성합니다.
 * - leading: 왼쪽 (로고, 뒤로가기 등)
 * - title: 가운데 영역 (남는 너비를 모두 차지)
 * - actions: 오른쪽 아이콘 버튼들 (간격 8)
 * 상태바(노치) 영역은 포함하지 않으므로, 화면에서 safe area 위쪽 여백을 먼저 두세요.
 *
 * @example
 * <AppBar leading={<Logo />} actions={<NotificationButton />} />
 */
import type { ReactNode } from 'react';

import { View } from 'react-native';

export type AppBarProps = {
  leading?: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
};

export const AppBar = (props: AppBarProps) => {
  const { leading, title, actions } = props;

  return (
    <View className="h-[56px] flex-row items-center gap-8 bg-background-white px-16">
      {leading}
      <View className="h-[30px] flex-1 justify-center">{title}</View>
      <View className="flex-row items-center justify-end gap-8">{actions}</View>
    </View>
  );
};
