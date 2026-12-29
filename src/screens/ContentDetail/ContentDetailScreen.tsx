import { useState } from 'react';

import { Image, ScrollView, Text, View } from 'react-native';

import { useRouter } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ActionBar } from '@/features/content/components/ActionBar';
import { ContentCard } from '@/features/content/components/ContentCard';
import { AppBar, AppBarIconAction } from '@/shared/components/AppBar';
import { CategoryTag } from '@/shared/components/CategoryTag';
import { SectionHeader } from '@/shared/components/SectionHeader';

import { ArticleBody } from './components/ArticleBody';
import { useContentDetail } from './hooks/useContentDetail';

export type ContentDetailScreenProps = {
  contentId: string;
};

// TODO: 공유할 링크 주소가 정해지면 Share.share로 연결합니다.
const handleShare = () => {};

export const ContentDetailScreen = (props: ContentDetailScreenProps) => {
  const { contentId } = props;

  const router = useRouter();
  const { top: safeAreaTop, bottom: safeAreaBottom } = useSafeAreaInsets();
  const { category, title, date, author, views, likes, image, blocks, recommendations } =
    useContentDetail(contentId);

  // TODO: 좋아요 API가 생기면 서버 값으로 바꿉니다.
  const [isLiked, setIsLiked] = useState(false);

  const handleBack = () => {
    if (router.canGoBack()) router.back();
    else router.replace('/content');
  };
  const handleToggleLike = () => setIsLiked((prev) => !prev);
  const handleOpenContent = (id: string) =>
    router.push({ pathname: '/content/[id]', params: { id } });

  return (
    <View
      className="flex-1 bg-surface-white"
      style={{ paddingTop: safeAreaTop, paddingBottom: safeAreaBottom }}
    >
      <AppBar
        depth="2+"
        onPressBack={handleBack}
        actions={<AppBarIconAction icon="share" accessibilityLabel="공유" onPress={handleShare} />}
      />

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="aspect-[16/9] w-full bg-surface-graySubtle">
          <Image source={image} resizeMode="cover" style={{ width: '100%', height: '100%' }} />
        </View>

        <View className="gap-16 px-16 pb-24 pt-20">
          <View className="gap-8">
            <CategoryTag category={category} />
            <Text
              accessibilityRole="header"
              className="font-pretendard text-[22px] font-semibold leading-[30.8px] tracking-[-0.43px] text-text-01"
            >
              {title}
            </Text>
            <Text className="font-pretendard text-[12px] leading-[16px] tracking-[0.3px] text-text-03">
              {`${date}  ·  ${author}  ·  조회 ${views.toLocaleString()}`}
            </Text>
          </View>

          <View className="h-px bg-divider-02" />

          <ArticleBody blocks={blocks} />

          <View className="pt-12">
            <SectionHeader title="함께 보면 좋은 글" />
            <View className="flex-row gap-[11px]">
              {recommendations.map(({ id, ...content }) => (
                <View key={id} className="flex-1">
                  <ContentCard size="small" {...content} onPress={() => handleOpenContent(id)} />
                </View>
              ))}
            </View>
          </View>
        </View>
      </ScrollView>

      <ActionBar
        like={isLiked ? 'on' : 'off'}
        likeCount={likes + (isLiked ? 1 : 0)}
        onPressShare={handleShare}
        onPressLike={handleToggleLike}
      />
    </View>
  );
};
