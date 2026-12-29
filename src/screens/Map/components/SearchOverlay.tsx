/** SearchOverlay - 검색창을 눌렀을 때 화면을 덮는 검색어 입력 */
import { useState } from 'react';

import { Pressable, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';
import { SearchBar } from '@/shared/components/SearchBar';

import { SEARCH_PLACEHOLDER } from './MapHeader';

const RECOMMENDED_KEYWORDS = ['경상국립대학교', '가좌동', '칠암동', '진주역'];

export type SearchOverlayProps = {
  initialKeyword: string;
  onSearch: (keyword: string) => void;
  onClose: () => void;
};

export const SearchOverlay = (props: SearchOverlayProps) => {
  const { initialKeyword, onSearch, onClose } = props;
  const [text, setText] = useState(initialKeyword);

  const handleSubmit = () => {
    const keyword = text.trim();
    if (keyword) onSearch(keyword);
  };

  return (
    <View className="absolute inset-0 bg-background-white pt-16">
      <View className="flex-row items-start gap-12 px-16">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="검색 닫기"
          hitSlop={10}
          onPress={onClose}
          className="h-[48px] justify-center"
        >
          <Icon name="arrow-left-24" size={24} color={color.icon.icDefault} />
        </Pressable>
        <SearchBar
          className="flex-1"
          state={text ? 'filled' : 'focused'}
          value={text}
          placeholder={SEARCH_PLACEHOLDER}
          autoFocus
          onChangeText={setText}
          onSubmit={handleSubmit}
          onClear={() => setText('')}
          recommendedKeywords={RECOMMENDED_KEYWORDS}
          onPressKeyword={onSearch}
        />
      </View>
    </View>
  );
};
