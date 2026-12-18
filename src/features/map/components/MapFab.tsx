/**
 * MapFab - 지도 오른쪽 원형 버튼 (Figma: mapFab)
 *
 * @description 44×44 버튼입니다. 여러 개는 세로로 8 간격을 두고 쌓습니다.
 * - icon: favorite(즐겨찾기) / nearby(주변) / myLocation(현재 위치)
 * - state: default / active(켜짐, 아이콘이 주황). 누르는 동안 어두워집니다(PressableSurface)
 *
 * @example
 * <MapFab icon="myLocation" state="active" onPress={handlePressMyLocation} />
 */
import MyLocation from '@/assets/icons/map/myLocation.svg';
import { color } from '@/constants/colors';
import { shadows } from '@/constants/shadows';
import { Icon } from '@/shared/components/Icon';
import { PressableSurface } from '@/shared/components/PressableSurface';

export type MapFabIcon = 'favorite' | 'nearby' | 'myLocation';

export type MapFabProps = {
  icon: MapFabIcon;
  state?: 'default' | 'active';
  onPress?: () => void;
};

const ICON_SIZE = 24;

const LABEL: Record<MapFabIcon, string> = {
  favorite: '즐겨찾기',
  nearby: '주변',
  myLocation: '현재 위치',
};

const renderIcon = (icon: MapFabIcon, iconColor: string) => {
  // 현재 위치 아이콘은 통합 아이콘 세트에 없어 지도 전용 SVG를 씁니다.
  if (icon === 'myLocation') {
    return <MyLocation width={ICON_SIZE} height={ICON_SIZE} color={iconColor} />;
  }
  return <Icon name={icon === 'favorite' ? 'star' : 'location'} size={ICON_SIZE} color={iconColor} />;
};

export const MapFab = (props: MapFabProps) => {
  const { icon, state = 'default', onPress } = props;
  const isActive = state === 'active';

  return (
    <PressableSurface
      accessibilityLabel={LABEL[icon]}
      aria-selected={isActive}
      pressedOpacity={0.12}
      onPress={onPress}
      className="h-[44px] w-[44px] items-center justify-center rounded-full bg-background-white"
      style={shadows.elevated}
    >
      {renderIcon(icon, isActive ? color.icon.icPrimary : color.icon.icGray)}
    </PressableSurface>
  );
};
