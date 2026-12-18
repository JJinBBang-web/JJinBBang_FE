/**
 * ReviewCard - 리뷰 카드 (Figma: reviewCard)
 *
 * @description 리뷰 피드 한 건을 카드로 보여 줍니다. 너비는 부모에 맞춰 늘어나고(최소 300) 높이는 내용에 맞춰집니다.
 * 매물·중개사 상세의 요약 목록은 ReviewRow를 씁니다.
 * - isBlurred: 학교 미인증 사용자에게 본문(주소·내용·반응)을 흐리게 보여 줍니다 (Figma의 blur=on)
 * - photoUrls: 0장이면 사진을 숨기고, 2장 이상이면 "+나머지 장수"를 표시합니다 (Figma의 showPhoto, count)
 * - likeCount: 0이면 좋아요를 숨깁니다 (Figma의 showLikes)
 *
 * @example
 * <ReviewCard
 *   rating="good"
 *   verifiedLabel="학교인증 완료"
 *   time="1시간 전"
 *   address="진주시 진주대로 501"
 *   title="“채광이 정말 좋은 남향 원룸”"
 *   description="신축이라 시설이 깨끗하고 관리인분이 수리를 바로 바로 해줘요."
 *   photoUrls={[uri1, uri2]}
 *   viewCount={120}
 *   likeCount={5}
 *   onPress={handleOpenReview}
 *   onPressMap={handleOpenMap}
 * />
 */
import { Image, Pressable, Text, View } from 'react-native';

import { BlurView } from 'expo-blur';

import { color } from '@/constants/colors';
import { Icon, type IconName } from '@/shared/components/Icon';
import type { RatingType } from '@/shared/components/rating';
import { RatingBadge } from '@/shared/components/RatingBadge';

export type ReviewCardProps = {
  rating: RatingType;
  verifiedLabel?: string;
  time: string;
  address: string;
  title: string;
  description: string;
  photoUrls?: string[];
  viewCount: number;
  likeCount: number;
  isBlurred?: boolean;
  onPress?: () => void;
  onPressMap?: () => void;
};

const META_ICON_SIZE = 14;
const BLUR_INTENSITY = 12;
// BlurView는 NativeWind className을 받지 않아 style로 넘깁니다.
const BLUR_FILL = { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0 } as const;

const MetaCount = (props: { icon: IconName; count: number; label: string }) => (
  <View
    className="flex-row items-center gap-2"
    accessible
    accessibilityLabel={`${props.label} ${props.count}`}
  >
    <Icon name={props.icon} size={META_ICON_SIZE} color={color.icon.icGray} />
    <Text className="typo-KR_Body_12_R text-text-04">{props.count}</Text>
  </View>
);

const Photo = (props: { photoUrls: string[] }) => {
  const { photoUrls } = props;
  const restCount = photoUrls.length - 1;

  return (
    <View className="h-[64px] w-[64px] overflow-hidden rounded-8">
      <Image source={{ uri: photoUrls[0] }} resizeMode="cover" className="h-full w-full" />
      {restCount > 0 ? (
        <View className="absolute bottom-8 right-8 rounded-full bg-surface-overlayMedium px-4">
          <Text className="typo-KR_Body_10_SB text-text-white">{`+${restCount}`}</Text>
        </View>
      ) : null}
    </View>
  );
};

export const ReviewCard = (props: ReviewCardProps) => {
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
    isBlurred = false,
    onPress,
    onPressMap,
  } = props;

  return (
    <View className="w-full min-w-[300px] gap-16 rounded-12 border border-border-disabled bg-background-white p-16">
      {/* 카드 전체 누름 영역은 뒤에 깔아 "지도로 보기" 버튼과 겹치지 않게 합니다. */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        disabled={!onPress}
        onPress={onPress}
        className="absolute inset-0"
      />

      <View className="flex-row items-center justify-between" style={{ pointerEvents: 'none' }}>
        <View className="flex-row items-center gap-6">
          <RatingBadge rating={rating} />
          {verifiedLabel ? (
            <>
              <Text className="typo-KR_Body_14_R text-text-01">·</Text>
              <View className="flex-row items-center gap-2">
                <Icon name="verifiedCheck-fill" size={14} color={color.icon.icPrimary} />
                <Text className="typo-KR_Body_12_SB text-text-primary">{verifiedLabel}</Text>
              </View>
            </>
          ) : null}
        </View>
        <Text className="typo-KR_Body_12_R text-text-04">{time}</Text>
      </View>

      <View
        className="gap-16"
        style={{ pointerEvents: isBlurred ? 'none' : 'box-none' }}
        aria-hidden={isBlurred}
      >
        <View className="gap-8" style={{ pointerEvents: 'none' }}>
          <View className="flex-row items-center gap-4">
            <Icon name="location-fill" size={18} color={color.icon.icDefault} />
            <Text numberOfLines={1} className="shrink typo-KR_Body_18_SB text-text-01">
              {address}
            </Text>
          </View>
          <View className="flex-row items-start gap-12 rounded-8 bg-background-graySubtler px-[14px] py-12">
            <View className="flex-1 gap-6">
              <Text className="font-pretendard text-[15px] font-bold leading-[21px] text-text-01">
                {title}
              </Text>
              <Text numberOfLines={2} className="typo-KR_Body_14_R text-text-02">
                {description}
              </Text>
            </View>
            {photoUrls.length > 0 ? <Photo photoUrls={photoUrls} /> : null}
          </View>
        </View>

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-8" style={{ pointerEvents: 'none' }}>
            <MetaCount icon="eye" count={viewCount} label="조회" />
            {likeCount > 0 ? <MetaCount icon="heart" count={likeCount} label="좋아요" /> : null}
          </View>
          {onPressMap ? (
            <Pressable
              accessibilityRole="button"
              hitSlop={8}
              onPress={onPressMap}
              className="flex-row items-center py-6"
            >
              <Text className="typo-KR_Body_12_SB text-text-02">지도로 보기</Text>
              <Icon name="chevron-right-16" size={16} color={color.icon.icDefault} />
            </Pressable>
          ) : null}
        </View>

        {/* 미인증 사용자용: 본문 위에 블러를 덮어 내용이 읽히지 않게 합니다. */}
        {isBlurred ? (
          <BlurView
            intensity={BLUR_INTENSITY}
            tint="light"
            experimentalBlurMethod="dimezisBlurView"
            style={BLUR_FILL}
          />
        ) : null}
      </View>
    </View>
  );
};
