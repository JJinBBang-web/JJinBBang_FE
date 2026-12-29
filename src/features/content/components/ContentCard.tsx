/**
 * ContentCard - 콘텐츠 카드 (Figma: contentCard)
 *
 * @description 콘텐츠(꿀팁 글) 한 건을 요약해 보여 줍니다. 너비는 부모 그리드·가로 스크롤이 정합니다.
 * 매물은 RoomCard, 리뷰는 리뷰 카드를 씁니다.
 * - size: large(썸네일 높이 120, 최소 너비 166, 기본) / small(썸네일 높이 112, 콘텐츠 탭 2열 그리드용)
 * - category: tip / realEstate / life / campus. 배경과 태그 색이 바뀝니다
 * - views / likes: 넘기지 않으면 숨깁니다 (Figma의 showStats / showLikes). 1,000부터는 1.2k처럼 줄여 씁니다
 *
 * @example
 * <ContentCard
 *   category="tip"
 *   title="자취방 계약 전 필수 체크리스트"
 *   date="2024.02.20"
 *   views={120}
 *   likes={5}
 *   image={{ uri }}
 *   onPress={handleOpenContent}
 * />
 */
import { useId } from 'react';

import { Image, type ImageSourcePropType, Pressable, Text, View } from 'react-native';

import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { color } from '@/constants/colors';
import { CategoryTag, type ContentCategory } from '@/shared/components/CategoryTag';
import { Icon, type IconName } from '@/shared/components/Icon';

export type ContentCardSize = 'large' | 'small';

export type ContentCardProps = {
  size?: ContentCardSize;
  category: ContentCategory;
  title: string;
  date: string;
  views?: number;
  likes?: number;
  image?: ImageSourcePropType;
  onPress?: () => void;
};

const STAT_ICON_SIZE = 14;

/** 사이즈별 레이아웃. small은 좁은 화면에서도 2열이 유지되게 이미지 영역을 너비 비율로 둡니다. */
const SIZE_STYLE = {
  large: {
    container: 'min-w-[166px]',
    thumbnail: 'h-[120px]',
    image: 'w-[124px]',
    gradient: 'right-[16px] w-[110px]',
    tag: 'left-[14px] top-[13px]',
    title: 'left-[14px] top-[46px] w-[98px] text-[15px] font-bold leading-[21px]',
  },
  small: {
    container: '',
    thumbnail: 'h-[112px]',
    image: 'w-[57.83%]',
    gradient: 'left-[41.57%] right-[13.25%]',
    tag: 'left-12 top-[14px]',
    title: 'left-12 right-12 top-[44px] text-[11px] font-semibold leading-[14px]',
  },
} as const;

const BACKGROUND: Record<ContentCategory, string> = {
  tip: color.surface.primarySubtle,
  realEstate: color.surface.categoryRealEstateSubtle,
  life: color.surface.categoryLifeSubtle,
  campus: color.surface.categorySchoolSubtle,
};

/** 1234 → 1.2k (소수 첫째 자리 아래는 버림) */
const formatCount = (count: number) =>
  count < 1000 ? `${count}` : `${Math.floor(count / 100) / 10}k`;

const Stat = (props: { icon: IconName; value: number }) => (
  <View className="flex-row items-center gap-2">
    <Icon name={props.icon} size={STAT_ICON_SIZE} color={color.icon.icGray} />
    <Text className="typo-KR_Body_12_R text-text-03">{formatCount(props.value)}</Text>
  </View>
);

export const ContentCard = (props: ContentCardProps) => {
  const { size = 'large', category, title, date, views, likes, image, onPress } = props;
  const gradientId = `contentCard${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const background = BACKGROUND[category];
  const sizeStyle = SIZE_STYLE[size];

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      disabled={!onPress}
      onPress={onPress}
      className={`w-full gap-8 ${sizeStyle.container}`}
    >
      <View
        className={`overflow-hidden rounded-12 ${sizeStyle.thumbnail}`}
        style={{ backgroundColor: background }}
      >
        {image ? (
          <View className={`absolute bottom-0 right-0 top-0 ${sizeStyle.image}`}>
            <Image source={image} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
          </View>
        ) : null}
        {/* 배경색이 이미지 왼쪽으로 자연스럽게 이어지게 합니다. */}
        <View className={`absolute bottom-0 top-0 ${sizeStyle.gradient}`}>
          <Svg width="100%" height="100%">
            <Defs>
              <LinearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0">
                <Stop offset="0" stopColor={background} stopOpacity={1} />
                <Stop offset="0.35" stopColor={background} stopOpacity={0.85} />
                <Stop offset="1" stopColor={background} stopOpacity={0} />
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
          </Svg>
        </View>

        <View className={`absolute ${sizeStyle.tag}`}>
          <CategoryTag category={category} surface="white" />
        </View>
        <Text
          numberOfLines={2}
          className={`absolute font-pretendard text-text-01 ${sizeStyle.title}`}
        >
          {title}
        </Text>
      </View>

      <View className="flex-row items-center justify-between gap-8">
        <View className="flex-row items-center gap-8">
          {views === undefined ? null : <Stat icon="eye" value={views} />}
          {views === undefined || likes === undefined ? null : <Stat icon="heart" value={likes} />}
        </View>
        <Text className="typo-KR_Body_12_R text-text-03">{date}</Text>
      </View>
    </Pressable>
  );
};
