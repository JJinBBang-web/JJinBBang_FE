import { useState } from 'react';

import { FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ContentCard } from '@/features/content/components/ContentCard';
import { ContentThumbnail } from '@/features/content/components/ContentThumbnail';
import { AppBar } from '@/shared/components/AppBar';
import { Chip } from '@/shared/components/Chip';
import { ChipGroup } from '@/shared/components/ChipGroup';

import { type Content, type ContentFilter, useContentFeed } from './hooks/useContentFeed';

const COLUMN_COUNT = 2;

const FILTERS: { value: ContentFilter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'tip', label: '꿀팁' },
  { value: 'realEstate', label: '부동산' },
  { value: 'life', label: '생활' },
  { value: 'campus', label: '학교생활' },
];

export const ContentScreen = () => {
  const router = useRouter();
  const { top: safeAreaTop } = useSafeAreaInsets();

  const [filter, setFilter] = useState<ContentFilter>('all');
  const { banner, bannerCount, contents } = useContentFeed(filter);

  const handleOpenContent = (id: string) =>
    router.push({ pathname: '/content/[id]', params: { id } });

  const renderContent = ({ item, index }: { item: Content; index: number }) => {
    const { id, ...content } = item;
    const isAloneInRow = index === contents.length - 1 && index % COLUMN_COUNT === 0;

    return (
      <>
        <View className="flex-1">
          <ContentCard size="small" {...content} onPress={() => handleOpenContent(id)} />
        </View>
        {/* 마지막 줄에 카드가 하나면 옆 칸을 비워 카드 너비를 유지합니다. */}
        {isAloneInRow ? <View className="flex-1" /> : null}
      </>
    );
  };

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: safeAreaTop }}>
      <AppBar title="콘텐츠" hasLeading={false} />

      <FlatList
        data={contents}
        keyExtractor={(content) => content.id}
        renderItem={renderContent}
        numColumns={COLUMN_COUNT}
        showsVerticalScrollIndicator={false}
        columnWrapperClassName="gap-[11px] px-16 pb-24"
        ListHeaderComponent={
          <View className="gap-16 pb-16 pt-4">
            <View className="px-16">
              <ContentThumbnail
                image={banner.image}
                category={banner.category}
                title={banner.title}
                page={1}
                total={bannerCount}
                onPress={() => handleOpenContent(banner.id)}
              />
            </View>
            <ChipGroup accessibilityRole="radiogroup" accessibilityLabel="콘텐츠 카테고리">
              {FILTERS.map(({ value, label }) => (
                <Chip
                  key={value}
                  size="medium"
                  text={label}
                  chipStyle={value === filter ? 'fill' : 'line'}
                  state={value === filter ? 'selected' : 'default'}
                  accessibilityRole="radio"
                  onPress={() => setFilter(value)}
                />
              ))}
            </ChipGroup>
          </View>
        }
      />
    </View>
  );
};
