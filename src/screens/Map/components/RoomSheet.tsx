/**
 * RoomSheet - 지도 아래에 올라오는 매물 카드 시트
 *
 * @description 지도를 계속 움직일 수 있어야 해서 딤이 있는 공용 BottomSheet를 쓰지 않습니다.
 * 손잡이를 위로 끌거나 누르면 펼쳐지고, 아래로 끌면 접히거나 닫힙니다. 매물이 하나면 펼치지 않습니다.
 */
import { useMemo } from 'react';

import { FlatList, PanResponder, View } from 'react-native';

import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';

import { shadows } from '@/constants/shadows';
import { RoomCard } from '@/features/map/components/RoomCard';
import { formatPrice, type MapRoom } from '@/screens/Map/hooks/useMapRooms';

/** 접힌 높이 = 손잡이 28 + 위아래 여백 24씩 + 카드 92 */
export const SHEET_HEIGHT = 168;

const DRAG_DISTANCE = 30;
const TAP_DISTANCE = 4;
// TODO: 매물 사진 API가 연결되면 바꿉니다.
const TEMP_IMAGE = { uri: undefined };

const getPriceText = (room: MapRoom) => {
  if (room.deal === '월세') return `보증금 ${room.deposit} · 월세 ${room.rent}만`;
  return `${room.deal} ${formatPrice(room.deposit)}`;
};

export type RoomSheetProps = {
  rooms: MapRoom[];
  isExpanded: boolean;
  /** 펼쳤을 때 높이 */
  expandedHeight: number;
  onChangeExpanded: (isExpanded: boolean) => void;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
};

export const RoomSheet = (props: RoomSheetProps) => {
  const { rooms, isExpanded, expandedHeight, onChangeExpanded, onClose, onToggleFavorite } = props;
  const canExpand = rooms.length > 1;

  const { panHandlers } = useMemo(
    () =>
      PanResponder.create({
        onStartShouldSetPanResponder: () => true,
        onPanResponderRelease: (_, { dy }) => {
          // 끌지 않고 누르기만 하면 펼치기 · 접기를 바꿉니다.
          if (Math.abs(dy) < TAP_DISTANCE && canExpand) onChangeExpanded(!isExpanded);
          if (dy < -DRAG_DISTANCE && canExpand) onChangeExpanded(true);
          if (dy > DRAG_DISTANCE) {
            if (isExpanded) onChangeExpanded(false);
            else onClose();
          }
        },
      }),
    [canExpand, isExpanded, onChangeExpanded, onClose],
  );

  const height = isExpanded ? expandedHeight : SHEET_HEIGHT;
  const heightStyle = useAnimatedStyle(() => ({ height: withTiming(height, { duration: 250 }) }));

  return (
    <View
      className="absolute inset-x-0 bottom-0 overflow-hidden rounded-t-20 bg-surface-white"
      style={shadows.sheet}
    >
      <Animated.View style={heightStyle}>
        <View {...panHandlers} className="h-[28px] select-none items-center justify-center">
          <View className="h-4 w-[75px] rounded-full bg-surface-disabled" />
        </View>
        <FlatList
          data={rooms}
          keyExtractor={(room) => room.id}
          contentContainerClassName="gap-24 px-20 py-24"
          renderItem={({ item }) => (
            <RoomCard
              type="map"
              image={TEMP_IMAGE}
              title={item.title}
              priceText={getPriceText(item)}
              details={`${item.floor}층 · ${item.area}평 · 관리비 ${item.maintenance}만`}
              tags={item.tags}
              isFavorite={item.isFavorite}
              onPressFavorite={() => onToggleFavorite(item.id)}
            />
          )}
        />
      </Animated.View>
    </View>
  );
};
