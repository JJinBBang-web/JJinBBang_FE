/**
 * ContentThumbnail - 콘텐츠 탭 상단 배너 (Figma: contentThumbnail)
 *
 * @description 대표 콘텐츠 한 장을 이미지와 제목으로 소개합니다. 너비는 부모에 맞춰 늘어나고 높이는 200입니다.
 * 일반 목록에는 ContentCard를 씁니다. 자동 롤링과 스와이프는 정책이 정해지지 않아 넣지 않았습니다.
 * - page / total: 현재 순서(1부터) / 전체 배너 수 (Figma 기준 최대 5개)
 *
 * @example
 * <ContentThumbnail
 *   image={{ uri }}
 *   category="tip"
 *   title="기숙사 생활 꿀팁 Top 5"
 *   page={1}
 *   total={5}
 *   onPress={handleOpenContent}
 * />
 */
import { useId } from 'react';

import { Image, type ImageSourcePropType, Pressable, Text, View } from 'react-native';

import Svg, { Defs, LinearGradient, Rect, Stop } from 'react-native-svg';

import { palette } from '@/constants/colors';
import { CategoryTag, type ContentCategory } from '@/shared/components/CategoryTag';

export type ContentThumbnailProps = {
  image: ImageSourcePropType;
  category: ContentCategory;
  title: string;
  page: number;
  total: number;
  onPress?: () => void;
};

/** 배너 안 페이지 표시 (Figma: pageIndicator) */
const PageIndicator = (props: { page: number; total: number }) => {
  const { page, total } = props;

  return (
    <View className="flex-row gap-4">
      {Array.from({ length: total }, (_, index) => index + 1).map((item) => (
        <View
          key={item}
          className={`h-6 rounded-full ${item === page ? 'w-[14px]' : 'w-6'}`}
          style={{
            backgroundColor: item === page ? palette.neutral.white100 : palette.neutral.white50,
          }}
        />
      ))}
    </View>
  );
};

export const ContentThumbnail = (props: ContentThumbnailProps) => {
  const { image, category, title, page, total, onPress } = props;
  const gradientId = `contentThumbnail${useId().replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${total}개 중 ${page}번째`}
      disabled={!onPress}
      onPress={onPress}
      className="h-[200px] w-full justify-end gap-10 overflow-hidden rounded-12 bg-surface-graySubtle p-16"
    >
      <View className="absolute inset-0">
        <Image source={image} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
      </View>
      <View className="absolute inset-0">
        <Svg width="100%" height="100%">
          <Defs>
            <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0.35" stopColor={palette.gray.black} stopOpacity={0} />
              <Stop offset="1" stopColor={palette.gray.black} stopOpacity={0.65} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </Svg>
      </View>

      <CategoryTag category={category} />
      <View className="flex-row items-end gap-12">
        <Text
          numberOfLines={2}
          className="flex-1 font-pretendard text-[18px] font-semibold leading-[26px] tracking-[-0.04px] text-text-white"
        >
          {title}
        </Text>
        <PageIndicator page={page} total={total} />
      </View>
    </Pressable>
  );
};
