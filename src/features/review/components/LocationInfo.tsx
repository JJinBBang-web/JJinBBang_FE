/**
 * LocationInfo - 리뷰 상세 위치 정보 (Figma: locationInfo)
 *
 * @description 주소와 지도를 보여 줍니다. 너비는 부모에 맞춰 늘어나고 지도 높이는 180입니다.
 * - address: 주소
 * - map: 지도 자리에 넣을 화면 (지도 SDK 뷰 또는 정적 지도 이미지). 가운데 핀은 이 컴포넌트가 그립니다.
 *
 * @example
 * <LocationInfo address="경상남도 진주시 진주대로 501" map={<StaticMap />} />
 */
import type { ReactNode } from 'react';

import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type LocationInfoProps = {
  address: string;
  map?: ReactNode;
};

const PIN_SIZE = 32;

export const LocationInfo = (props: LocationInfoProps) => {
  const { address, map } = props;

  return (
    <View className="w-full gap-12">
      <View className="flex-row items-center gap-4">
        <Icon name="location-fill" size={20} />
        <Text className="typo-KR_Body_16_R shrink text-text-01">{address}</Text>
      </View>
      <View className="h-[180px] overflow-hidden rounded-12 bg-surface-graySubtle">
        {map}
        {/* 핀 끝이 지도 중심을 가리키도록 핀 높이의 절반만큼 위로 올립니다. */}
        <View
          className="absolute inset-0 items-center justify-center"
          style={{ paddingBottom: PIN_SIZE, pointerEvents: 'none' }}
        >
          <Icon name="location-fill" size={PIN_SIZE} color={color.icon.icPrimary} />
        </View>
      </View>
    </View>
  );
};
