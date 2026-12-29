/** MapHeader - 지도 위쪽의 뒤로 가기 · 검색창 · 필터 바 */
import { Pressable, ScrollView, View } from 'react-native';

import { color } from '@/constants/colors';
import type { FilterItem } from '@/screens/Map/hooks/useMapFilter';
import { Filter } from '@/shared/components/Filter';
import { Icon } from '@/shared/components/Icon';
import { SearchBar } from '@/shared/components/SearchBar';


export const SEARCH_PLACEHOLDER = '지역, 지하철역, 학교 검색';

export type MapHeaderProps = {
  keyword: string;
  filterItems: FilterItem[];
  hasFilter: boolean;
  onPressBack: () => void;
  onPressSearch: () => void;
  onClearKeyword: () => void;
  onPressFilter: () => void;
  onResetFilter: () => void;
};

export const MapHeader = (props: MapHeaderProps) => {
  const {
    keyword,
    filterItems,
    hasFilter,
    onPressBack,
    onPressSearch,
    onClearKeyword,
    onPressFilter,
    onResetFilter,
  } = props;

  return (
    <View className="gap-12 border-b border-divider-02 bg-background-white pb-8 pt-16">
      <View className="flex-row items-center gap-12 px-16">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="뒤로 가기"
          hitSlop={10}
          onPress={onPressBack}
        >
          <Icon name="arrow-left-24" size={24} color={color.icon.icDefault} />
        </Pressable>
        <SearchBar
          className="flex-1"
          state={keyword ? 'result' : 'default'}
          value={keyword}
          placeholder={SEARCH_PLACEHOLDER}
          onPress={onPressSearch}
          onClear={onClearKeyword}
        />
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerClassName="gap-8 px-16"
      >
        <Filter
          type="icon"
          size="medium"
          label="전체 필터"
          state={hasFilter ? 'selected' : 'default'}
          onPress={onPressFilter}
        />
        <View className="w-px bg-divider-02" />
        {hasFilter ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="필터 초기화"
            onPress={onResetFilter}
            className="h-[36px] w-[36px] items-center justify-center rounded-8 border border-border-disabled bg-surface-white"
          >
            <Icon name="refresh" size={20} color={color.icon.icDefault} />
          </Pressable>
        ) : null}
        {filterItems.map((item) => (
          <Filter
            key={item.key}
            size="medium"
            label={item.label}
            state={item.isApplied ? 'selected' : 'default'}
            onPress={onPressFilter}
          />
        ))}
      </ScrollView>
    </View>
  );
};
