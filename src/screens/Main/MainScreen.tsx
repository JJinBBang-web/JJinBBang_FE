import { Text, View } from 'react-native';

import { useRouter } from 'expo-router';

import { Button } from '@/shared/components/Button';

export const MainScreen = () => {
  const router = useRouter();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 }}>
      <Text>홈</Text>
      {/* TODO: 홈 화면을 만들면 지우고, 홈의 검색창·지도 버튼을 /map에 연결합니다. */}
      <Button size="medium" text="지도 열기 (임시)" onPress={() => router.navigate('/map')} />
    </View>
  );
};
