/**
 * MapMarker - 지도 위 매물 수·지역·건물 마커 (Figma: mapMarker)
 *
 * @description 지도 축척에 맞는 type을 골라 씁니다. 너비는 글자 길이에 맞춰 늘어나고,
 * 지도 좌표는 마커 중심에 맞춥니다. 같은 축척에서 MapMarkerPrice와 함께 쓰지 않습니다.
 * - type: spot(수량) / region(수량 + 지역명) / province(광역 지역명) / building(집 아이콘 + 건물명)
 * - state: default / selected. Figma에는 spot·building만 selected가 있습니다.
 *
 * @example
 * <MapMarker type="spot" count={12} state="selected" />
 * <MapMarker type="region" count={3} label="가좌동" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { shadows } from '@/constants/shadows';
import { Icon } from '@/shared/components/Icon';

type MarkerState = 'default' | 'selected';

export type MapMarkerProps =
  | { type: 'spot'; count: number; state?: MarkerState }
  | { type: 'region'; count: number; label: string }
  | { type: 'province'; label: string }
  | { type: 'building'; label: string; state?: MarkerState };

const HOME_ICON_SIZE = 20;

const SpotMarker = (props: { count: number; isSelected: boolean }) => {
  const { count, isSelected } = props;

  return (
    <View
      className={`items-center justify-center overflow-hidden rounded-full border border-border-primary px-8 ${
        isSelected ? 'h-40 min-w-[40px]' : 'h-[36px] min-w-[36px]'
      }`}
    >
      {/* 면만 80% 투명도입니다. 글자와 테두리는 불투명합니다. */}
      <View className="absolute inset-0 bg-surface-primary opacity-80" />
      <Text className="typo-KR_Body_16_SB text-text-white">{count}</Text>
    </View>
  );
};

const RegionMarker = (props: { count: number; label: string }) => {
  const { count, label } = props;

  return (
    <View className="h-[29px] flex-row items-center gap-8 rounded-full border border-border-primary bg-surface-white pr-16">
      <View className="-my-px -ml-px h-[29px] min-w-[29px] items-center justify-center rounded-full bg-surface-primary px-8">
        <Text className="typo-KR_Body_14_SB text-text-white">{count}</Text>
      </View>
      <Text className="typo-KR_Body_14_SB text-text-primary">{label}</Text>
    </View>
  );
};

const ProvinceMarker = (props: { label: string }) => (
  <View className="h-[29px] items-center justify-center rounded-full bg-surface-primary px-8">
    <Text className="typo-KR_Body_14_SB text-text-white">{props.label}</Text>
  </View>
);

const BuildingMarker = (props: { label: string; isSelected: boolean }) => {
  const { label, isSelected } = props;

  return (
    <View
      className={`h-[28px] flex-row items-center gap-8 rounded-full border border-border-primary pr-16 ${
        isSelected ? 'bg-surface-primary' : 'bg-surface-white'
      }`}
      style={shadows.elevated}
    >
      <View
        className={`-my-px -ml-px h-[28px] w-[28px] items-center justify-center rounded-full border border-border-primary ${
          isSelected ? 'bg-surface-white' : 'bg-surface-primary'
        }`}
      >
        <Icon
          name="home-fill"
          size={HOME_ICON_SIZE}
          color={isSelected ? color.icon.icPrimary : color.icon.icWhite}
        />
      </View>
      <Text
        className={`typo-KR_Body_14_SB ${isSelected ? 'text-text-white' : 'text-text-primary'}`}
      >
        {label}
      </Text>
    </View>
  );
};

export const MapMarker = (props: MapMarkerProps) => {
  switch (props.type) {
    case 'spot':
      return <SpotMarker count={props.count} isSelected={props.state === 'selected'} />;
    case 'region':
      return <RegionMarker count={props.count} label={props.label} />;
    case 'province':
      return <ProvinceMarker label={props.label} />;
    case 'building':
      return <BuildingMarker label={props.label} isSelected={props.state === 'selected'} />;
  }
};
