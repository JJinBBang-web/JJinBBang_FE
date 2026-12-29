/**
 * RoomTypeSheet - 후기를 쓸 방 유형을 고르는 바텀시트 (Figma: 바텀시트 · 어디에 살았어요)
 *
 * @description 고르면 바로 `onSelect`를 부릅니다. 시트를 닫고 후기 쓰기로 넘기는 일은 화면에서 합니다.
 *
 * @example
 * <RoomTypeSheet isOpen={isRoomTypeOpen} onClose={handleCloseRoomType} onSelect={handleSelectRoomType} />
 */
import { View } from 'react-native';

import { BottomSheet } from '@/shared/components/BottomSheet';
import { OptionRow } from '@/shared/components/OptionRow';

export type RoomType = 'studio' | 'dormitory' | 'shareHouse';

export type RoomTypeSheetProps = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (roomType: RoomType) => void;
};

const ROOM_TYPE_OPTIONS: { value: RoomType; title: string; description: string }[] = [
  { value: 'studio', title: '자취방', description: '원룸, 투룸, 오피스텔' },
  { value: 'dormitory', title: '기숙사', description: '학교 기숙사, 사설 기숙사' },
  { value: 'shareHouse', title: '하숙 · 셰어하우스', description: '방을 나눠 쓰는 곳' },
];

export const RoomTypeSheet = (props: RoomTypeSheetProps) => {
  const { isOpen, onClose, onSelect } = props;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="어디에 살았나요?"
      subtitle="고르면 바로 후기 쓰기로 넘어가요"
    >
      <View className="gap-8 px-16 pb-8 pt-6">
        {ROOM_TYPE_OPTIONS.map(({ value, title, description }) => (
          <OptionRow
            key={value}
            title={title}
            description={description}
            onPress={() => onSelect(value)}
          />
        ))}
      </View>
    </BottomSheet>
  );
};
