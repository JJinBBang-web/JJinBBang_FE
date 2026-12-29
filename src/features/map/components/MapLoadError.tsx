/**
 * MapLoadError - 지도를 띄우지 못했을 때 지도 자리에 보이는 안내
 *
 * @description KakaoMapView 안에서만 씁니다. 개발 중에는 확인할 설정도 함께 알려 줍니다.
 *
 * @example
 * <MapLoadError reason="loadFailed" onRetry={reload} />
 */
import { View } from 'react-native';

import type { MapErrorReason } from '@/features/map/types/kakaoMap';
import { EmptyState } from '@/shared/components/EmptyState';


export type MapLoadErrorProps = {
  reason: MapErrorReason;
  onRetry: () => void;
};

const DEV_HINT: Record<MapErrorReason, string> = {
  missingKey: '.env의 EXPO_PUBLIC_KAKAO_MAP_JS_KEY를 확인하고 서버를 다시 켜 주세요',
  loadFailed: '카카오 디벨로퍼스의 JavaScript SDK 도메인과 카카오맵 사용 설정을 확인해 주세요',
};

export const MapLoadError = (props: MapLoadErrorProps) => {
  const { reason, onRetry } = props;

  return (
    <View className="absolute inset-0 items-center justify-center bg-background-white">
      <EmptyState
        icon="map"
        title="지도를 불러오지 못했어요"
        description={__DEV__ ? DEV_HINT[reason] : '잠시 후 다시 시도해 주세요'}
        button={reason === 'loadFailed' ? { text: '다시 시도', onPress: onRetry } : undefined}
      />
    </View>
  );
};
