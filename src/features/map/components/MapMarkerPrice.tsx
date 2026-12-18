/**
 * MapMarkerPrice - 지도 위 개별 매물 가격 마커 (Figma: mapMarkerPrice)
 *
 * @description 면적·거래 유형·가격을 말풍선으로 보여 줍니다. 지도 좌표는 말풍선 꼬리 끝에 맞춥니다.
 * - area / dealType / price: 예) "6평" / "월세" / "300/35"
 * - buildingName: 넘기면 말풍선 아래에 건물명이 보입니다 (Figma의 showBuildingName)
 *
 * @example
 * <MapMarkerPrice area="6평" dealType="월세" price="300/35" buildingName="가좌 OO빌" />
 */
import { Text, View } from 'react-native';

import MarkerTail from '@/assets/icons/map/markerTail.svg';
import { color, palette } from '@/constants/colors';
import { shadows } from '@/constants/shadows';

export type MapMarkerPriceProps = {
  area: string;
  dealType: string;
  price: string;
  buildingName?: string;
};

const TAIL_WIDTH = 11;
const TAIL_HEIGHT = 9;

export const MapMarkerPrice = (props: MapMarkerPriceProps) => {
  const { area, dealType, price, buildingName } = props;
  const metaStyle = { color: palette.neutral.white75 };

  return (
    <View className="items-center self-start">
      <View
        className="min-w-[60px] items-center rounded-6 bg-surface-primary px-12 py-6"
        style={shadows.fab}
      >
        <View className="flex-row gap-[3px]">
          <Text className="typo-KR_Body_10_SB" style={metaStyle}>
            {area}
          </Text>
          <Text className="typo-KR_Body_10_SB" style={metaStyle}>
            {dealType}
          </Text>
        </View>
        <Text className="typo-KR_Body_12_SB text-text-white">{price}</Text>
      </View>
      <View className="h-12">
        <MarkerTail width={TAIL_WIDTH} height={TAIL_HEIGHT} color={color.surface.primary} />
      </View>
      {buildingName ? (
        <View
          className="rounded-full px-8 py-2"
          style={{ backgroundColor: palette.neutral.black40 }}
        >
          <Text className="typo-KR_Body_10_SB text-text-white">{buildingName}</Text>
        </View>
      ) : null}
    </View>
  );
};
