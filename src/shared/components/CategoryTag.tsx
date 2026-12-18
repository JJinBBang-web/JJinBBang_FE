/**
 * CategoryTag - 콘텐츠 카테고리 태그 (Figma: categoryTag)
 *
 * @description 콘텐츠의 카테고리를 짧게 보여 줍니다. 누르는 요소가 아닙니다.
 * - category: tip(꿀팁) / realEstate(부동산) / life(생활) / campus(학교생활)
 * - surface: category(카테고리 색 면, 기본) / white(이미지 위 반투명 흰 면, 콘텐츠 카드용)
 *
 * @example
 * <CategoryTag category="tip" />
 */
import { Text, View } from 'react-native';

import { palette } from '@/constants/colors';

export type ContentCategory = 'tip' | 'realEstate' | 'life' | 'campus';

export type CategoryTagProps = {
  category: ContentCategory;
  surface?: 'category' | 'white';
};

const CATEGORY: Record<ContentCategory, { label: string; surface: string; text: string }> = {
  tip: { label: '꿀팁', surface: 'bg-surface-categoryTipSubtle', text: 'text-text-categoryTip' },
  realEstate: {
    label: '부동산',
    surface: 'bg-surface-categoryRealEstateSubtle',
    text: 'text-text-categoryRealEstate',
  },
  life: { label: '생활', surface: 'bg-surface-categoryLifeSubtle', text: 'text-text-categoryLife' },
  campus: {
    label: '학교생활',
    surface: 'bg-surface-categorySchoolSubtle',
    text: 'text-text-categorySchool',
  },
};

export const CategoryTag = (props: CategoryTagProps) => {
  const { category, surface = 'category' } = props;
  const { label, surface: surfaceClassName, text } = CATEGORY[category];
  const isWhite = surface === 'white';
  /** 콘텐츠 카드의 꿀팁 뱃지만 글자가 더 밝은 주황(text/primary)입니다. */
  const textClassName = isWhite && category === 'tip' ? 'text-text-primary' : text;

  return (
    <View
      className={`self-start rounded-4 px-6 ${isWhite ? 'py-4' : `py-[3px] ${surfaceClassName}`}`}
      style={isWhite ? { backgroundColor: palette.neutral.white75 } : undefined}
    >
      <Text
        className={`font-pretendard text-[11px] font-semibold leading-[14px] tracking-[0.34px] ${textClassName}`}
      >
        {label}
      </Text>
    </View>
  );
};
