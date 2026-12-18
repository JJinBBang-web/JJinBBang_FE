/**
 * ReviewRow - 리뷰 피드의 후기 한 줄 (Figma: 리뷰/후기 행)
 *
 * @description 평가 뱃지, 주소, 한 줄 요약, 본문 첫 줄, 사진, 조회·좋아요 수를 보여 줍니다. 너비는 부모를 따라갑니다.
 * - rating: 평가 뱃지(RatingBadge S)
 * - verifiedLabel: 넘기면 평가 뱃지 옆에 학교 인증 표시가 보입니다 (예: "학교인증 완료")
 * - photoUrls: 0장이면 사진 없음, 1장이면 사진 한 장, 2장 이상이면 첫 사진 위에 "+N"(나머지 장수)이 보입니다
 *   (Figma photo=none / single / multiple)
 * - viewCount: 조회 수는 항상 보입니다 / likeCount: 0이면 좋아요 수를 숨깁니다 (Figma 가이드)
 * - onPressMap: 넘기면 오른쪽 아래에 "지도로 보기"가 보입니다
 *
 * @example
 * <ReviewRow
 *   rating="good"
 *   verifiedLabel="학교인증 완료"
 *   time="1시간 전"
 *   address="진주시 진주대로 501"
 *   title="“채광이 정말 좋은 남향 원룸”"
 *   description="방음이 잘 되고 벌레가 없어서 1년 동안 정말 편하게 살았어요."
 *   photoUrls={photos}
 *   viewCount={120}
 *   likeCount={5}
 *   onPress={handleOpenReview}
 *   onPressMap={handleOpenMap}
 * />
 */
import { Image, Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';
import type { RatingType } from '@/shared/components/rating';
import { RatingBadge } from '@/shared/components/RatingBadge';

export type ReviewRowProps = {
  rating: RatingType;
  verifiedLabel?: string;
  time: string;
  address: string;
  title: string;
  description: string;
  photoUrls?: string[];
  viewCount: number;
  likeCount: number;
  onPress?: () => void;
  onPressMap?: () => void;
};

const META_ICON_SIZE = 14;

const Photo = (props: { photoUrls: string[] }) => {
  const { photoUrls } = props;
  const restCount = photoUrls.length - 1;

  return (
    <View className="self-stretch overflow-hidden rounded-8" style={{ aspectRatio: 1 }}>
      <Image source={{ uri: photoUrls[0] }} resizeMode="cover" className="h-full w-full" />
      {restCount > 0 ? (
        <View className="absolute bottom-8 right-10 rounded-full bg-surface-overlayMedium px-4">
          <Text className="typo-KR_Body_10_SB text-text-white">{`+${restCount}`}</Text>
        </View>
      ) : null}
    </View>
  );
};

const MetaCount = (props: { icon: 'eye' | 'heart'; count: number; label: string }) => {
  const { icon, count, label } = props;

  return (
    <View accessibilityLabel={`${label} ${count}`} className="flex-row items-center gap-2">
      <Icon name={icon} size={META_ICON_SIZE} color={color.icon.icGray} />
      <Text className="typo-KR_Body_12_R text-text-03">{count}</Text>
    </View>
  );
};

export const ReviewRow = (props: ReviewRowProps) => {
  const {
    rating,
    verifiedLabel,
    time,
    address,
    title,
    description,
    photoUrls = [],
    viewCount,
    likeCount,
    onPress,
    onPressMap,
  } = props;

  return (
    <View className="w-full gap-12 border-b border-divider-01 bg-surface-white py-[14px]">
      {/* 버튼 안에 버튼을 두지 않도록, 후기를 여는 영역과 "지도로 보기"를 나란히 둡니다. */}
      <Pressable
        accessibilityRole="button"
        onPress={onPress}
        disabled={!onPress}
        className="gap-12"
      >
      <View className="flex-row items-start gap-12">
        <View className="flex-1 flex-row items-center gap-4">
          <RatingBadge rating={rating} />
          {verifiedLabel ? (
            <>
              <Text className="typo-KR_Body_12_R text-text-01">·</Text>
              <View className="flex-row items-center gap-2">
                <Icon name="verifiedCheck-fill" size={12} color={color.icon.icPrimary} />
                <Text className="typo-KR_Body_10_SB text-text-primary">{verifiedLabel}</Text>
              </View>
            </>
          ) : null}
        </View>
        <Text className="typo-KR_Body_10_R text-text-03">{time}</Text>
      </View>

      <View className="flex-row gap-16">
        <View className="flex-1 gap-8">
          <View className="flex-row items-center gap-6">
            <Icon name="location-fill" size={META_ICON_SIZE} color={color.icon.icDefault} />
            <Text numberOfLines={1} className="shrink typo-KR_Body_14_SB text-text-01">
              {address}
            </Text>
          </View>
          <View className="gap-4 rounded-8 bg-background-graySubtler px-12 py-8">
            <Text numberOfLines={1} className="typo-KR_Body_12_SB text-text-01">
              {title}
            </Text>
            <Text numberOfLines={1} className="typo-KR_Body_10_R text-text-02">
              {description}
            </Text>
          </View>
        </View>
        {photoUrls.length > 0 ? <Photo photoUrls={photoUrls} /> : null}
      </View>
      </Pressable>

      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center gap-8">
          <MetaCount icon="eye" count={viewCount} label="조회" />
          {likeCount > 0 ? <MetaCount icon="heart" count={likeCount} label="좋아요" /> : null}
        </View>
        {onPressMap ? (
          <Pressable
            accessibilityRole="button"
            hitSlop={8}
            onPress={onPressMap}
            className="h-24 flex-row items-center gap-2 px-2"
          >
            <Text className="typo-KR_Body_12_SB text-text-03">지도로 보기</Text>
            <Icon name="chevron-right-16" size={16} color={color.icon.icGray} />
          </Pressable>
        ) : null}
      </View>
    </View>
  );
};
