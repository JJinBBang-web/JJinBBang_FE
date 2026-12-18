/**
 * ChipGroup - 칩 여러 개를 놓는 줄 (Figma: chip guide)
 *
 * @description `<Chip />`들을 Figma chip guide대로 놓습니다. 선택 여부나 아이콘은 각 `<Chip />`이 정하고,
 * 이 컴포넌트는 배치만 맡습니다.
 * - 칩 사이 간격: 6 (가로·세로)
 * - 왼쪽 여백: 16 (가이드는 왼쪽만 16으로 못 박았고, 오른쪽도 같은 16으로 맞췄습니다.)
 * - layout
 *   - scroll: 한 줄형. 화면 너비를 넘으면 가로 스크롤. (기본)
 *   - wrap: 두 줄 이상으로 줄바꿈. 왼쪽 정렬.
 * - 여백이 안에 들어 있으니, 부모에 가로 여백(`px-16`)이 이미 있으면 겹칩니다. 화면 가장자리에서 시작하는 곳에 놓아 주세요.
 *   바깥 위치·너비는 `className`으로 조절합니다.
 * - 하나만 고르는 칩 줄은 `accessibilityRole="radiogroup"`을 넘기세요.
 *
 * @example
 * <ChipGroup>
 *   <Chip size="large" text="전체" state="selected" />
 *   <Chip size="large" text="투룸" />
 * </ChipGroup>
 * <ChipGroup layout="wrap" accessibilityRole="radiogroup" accessibilityLabel="방 종류">
 *   <Chip size="large" text="원룸" accessibilityRole="radio" />
 * </ChipGroup>
 */
import { type ReactNode } from 'react';

import { ScrollView, View, type ViewProps } from 'react-native';

export type ChipGroupLayout = 'scroll' | 'wrap';

export type ChipGroupProps = {
  /** 놓을 `<Chip />`들 */
  children: ReactNode;
  /** scroll: 한 줄형, 넘치면 가로 스크롤 (기본) / wrap: 두 줄 이상으로 줄바꿈 */
  layout?: ChipGroupLayout;
  /** 바깥 위치·너비 등 배치용 클래스 (예: "mt-12"). 간격과 여백은 바꾸지 않습니다. */
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
  accessibilityRole?: ViewProps['accessibilityRole'];
};

/** 칩 사이 간격 6 · 왼쪽(과 오른쪽) 여백 16 */
const CONTENT_CLASS_NAME = 'gap-6 px-16';

export const ChipGroup = (props: ChipGroupProps) => {
  const {
    children,
    layout = 'scroll',
    className,
    testID,
    accessibilityLabel,
    accessibilityRole,
  } = props;

  if (layout === 'wrap') {
    return (
      <View
        testID={testID}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole={accessibilityRole}
        className={`flex-row flex-wrap ${CONTENT_CLASS_NAME} ${className ?? ''}`}
      >
        {children}
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      testID={testID}
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={accessibilityRole}
      className={`grow-0 ${className ?? ''}`}
      contentContainerClassName={CONTENT_CLASS_NAME}
    >
      {children}
    </ScrollView>
  );
};
