/**
 * RoomCard - 매물 카드 (Figma: roomCard)
 *
 * @description 매물 한 건을 보여 줍니다. 너비는 부모에 맞춰 늘어나고(최소 300) 높이는 내용에 맞춰집니다.
 * - type=standard: 최근 본 매물·관심 목록. region · deposit · rent
 * - type=map: 지도 하단 가로 카드. priceText · details
 * - tags: 최대 3개까지 보입니다
 * - isFavorite: 넘기면 사진 위에 찜 아이콘이 보입니다 (Figma의 showFavorite)
 * - rating: standard 오른쪽 위 평가 뱃지(good/neutral/bad). 넘기면 RatingBadge가 보입니다 (Figma의 showRating)
 *
 * @example
 * <RoomCard
 *   type="map"
 *   image={{ uri }}
 *   title="경상대 정문 3분 거리 풀옵션"
 *   priceText="보증금 300 · 월세 45만"
 *   details="2층 · 7평 · 관리비 5만"
 *   tags={['깨끗함', '역세권']}
 *   isFavorite={false}
 *   onPressFavorite={handleToggleFavorite}
 * />
 */
import { Image, type ImageSourcePropType, Pressable, Text, View } from 'react-native';

import { color, palette } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';
import type { RatingType } from '@/shared/components/rating';
import { RatingBadge } from '@/shared/components/RatingBadge';

type RoomCardBaseProps = {
  image: ImageSourcePropType;
  title: string;
  tags?: string[];
  isFavorite?: boolean;
  onPress?: () => void;
  onPressFavorite?: () => void;
};

export type RoomCardProps = RoomCardBaseProps &
  (
    | { type: 'standard'; region: string; deposit: string; rent: string; rating?: RatingType }
    | { type: 'map'; priceText: string; details: string }
  );

const MAX_TAGS = 3;
const FAVORITE_ICON_SIZE = 22;

const FavoriteButton = (props: { isFavorite: boolean; onPress?: () => void }) => {
  const { isFavorite, onPress } = props;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="찜"
      accessibilityState={{ selected: isFavorite }}
      hitSlop={10}
      onPress={onPress}
      className="absolute right-[9px] top-[7px]"
    >
      <Icon
        name="heart-fill"
        size={FAVORITE_ICON_SIZE}
        color={isFavorite ? color.icon.favoriteOn : palette.neutral.black30}
      />
      <View className="absolute inset-0">
        <Icon name="heart" size={FAVORITE_ICON_SIZE} color={color.icon.favoriteOff} />
      </View>
    </Pressable>
  );
};

const PriceItem = (props: { label: string; value: string }) => (
  <View className="flex-row items-center gap-2">
    <Text className="typo-KR_Body_12_R text-text-03">{props.label}</Text>
    <Text className="typo-KR_Body_12_SB text-text-02">{props.value}</Text>
  </View>
);

const StandardContent = (props: Extract<RoomCardProps, { type: 'standard' }>) => {
  const { region, title, deposit, rent, tags = [], rating } = props;

  return (
    <View className="flex-1 flex-row items-start gap-4">
      <View className="flex-1 gap-8">
        <Text className="font-pretendard text-[12px] font-medium leading-[17px] text-text-04">
          {region}
        </Text>
        <View className="gap-2">
          <Text numberOfLines={1} className="typo-KR_Body_16_SB text-text-01">
            {title}
          </Text>
          <View className="flex-row gap-6">
            <PriceItem label="보증금" value={deposit} />
            <PriceItem label="월세" value={rent} />
          </View>
        </View>
        <View className="flex-row gap-6">
          {tags.slice(0, MAX_TAGS).map((tag) => (
            <View key={tag} className="rounded-4 bg-surface-informationSubtle px-4 py-2">
              <Text className="typo-KR_Body_10_SB text-text-information">{tag}</Text>
            </View>
          ))}
        </View>
      </View>
      {rating ? <RatingBadge rating={rating} /> : null}
    </View>
  );
};

const MapContent = (props: Extract<RoomCardProps, { type: 'map' }>) => {
  const { title, priceText, details, tags = [] } = props;

  return (
    <View className="flex-1 gap-4">
      <Text numberOfLines={1} className="typo-KR_Body_16_SB text-text-01">
        {title}
      </Text>
      <Text numberOfLines={1} className="font-pretendard text-[15px] leading-[18px] text-text-01">
        {priceText}
      </Text>
      <Text numberOfLines={1} className="typo-KR_Body_12_R text-text-02">
        {details}
      </Text>
      <View className="flex-row gap-6">
        {tags.slice(0, MAX_TAGS).map((tag) => (
          <View key={tag} className="rounded-4 bg-surface-positiveSubtle px-6 py-[3px]">
            <Text className="font-pretendard text-[10px] font-semibold leading-[14px] tracking-[-0.2px] text-text-positive">
              {tag}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
};

export const RoomCard = (props: RoomCardProps) => {
  const { type, image, title, isFavorite, onPress, onPressFavorite } = props;
  const isMap = type === 'map';

  return (
    <View
      className={`w-full min-w-[300px] flex-row gap-12 ${
        isMap
          ? 'bg-surface-white'
          : 'items-center border-b border-border-disabled bg-background-white py-[14px]'
      }`}
    >
      {/* 찜 버튼과 겹치지 않게 카드 전체 누름 영역을 뒤에 깔아 둡니다. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={!onPress}
        onPress={onPress}
        className="absolute inset-0"
      />
      <View
        className={`overflow-hidden bg-surface-graySubtle ${
          isMap ? 'h-[92px] w-[92px] rounded-8' : 'h-[96px] w-[96px] rounded-12'
        }`}
        style={{ pointerEvents: 'box-none' }}
      >
        <View className="absolute inset-0" style={{ pointerEvents: 'none' }}>
          <Image source={image} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
        </View>
        {isFavorite === undefined ? null : (
          <FavoriteButton isFavorite={isFavorite} onPress={onPressFavorite} />
        )}
      </View>
      <View className="flex-1" style={{ pointerEvents: 'none' }}>
        {props.type === 'map' ? <MapContent {...props} /> : <StandardContent {...props} />}
      </View>
    </View>
  );
};
