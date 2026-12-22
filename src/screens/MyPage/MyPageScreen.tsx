/**
 * MyPageScreen - 하단 탭 MY 화면 (Figma: 찐빵_UI design_마이페이지 / 화면정의서 MY-01)
 *
 * @description 로그인했으면 내 정보와 활동(MyPageContent)을, 아니면 로그인 안내(GuestMyPage)를 보여 줍니다.
 * 로그인 여부와 내 정보는 useMyPage에서 받습니다. (지금은 샘플)
 */
import { View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppBar } from '@/shared/components/AppBar';

import { GuestMyPage } from './components/GuestMyPage';
import { MyPageContent } from './components/MyPageContent';
import { useMyPage } from './hooks/useMyPage';

export const MyPageScreen = () => {
  const insets = useSafeAreaInsets();
  const { isLoggedIn, data } = useMyPage();

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: insets.top }}>
      <AppBar title="마이 페이지" hasLeading={false} />
      {isLoggedIn ? <MyPageContent data={data} /> : <GuestMyPage />}
    </View>
  );
};
