/**
 * TabBar - 찐빵 ver.2 탭 바 (Figma: 03 Component/tab/tabBar)
 *
 * @description 서로 다른 목록·콘텐츠 영역(예: 매물 · 리뷰 · 콘텐츠)을 한 줄 탭으로 전환합니다.
 * 탭 여러 칸(`Tab`)과 아래 구분선을 한 줄로 묶습니다. 선택 여부는 `value`로 정해 주면 해당 칸이 선택됩니다.
 * - items: 탭 목록. `value`는 선택값, `label`은 보이는 이름, `count`는 항목 수(없으면 생략)
 * - value: 지금 선택된 탭의 value
 * - onChange: 다른 탭을 눌렀을 때 새 value로 호출
 * - layout (Figma variant와 같은 이름, 필수)
 *   - fill: 칸을 화면 너비에 똑같이 나눔. 탭이 2~3개일 때
 *   - scroll: 글자 폭대로 간격 20을 두고 나열. 탭이 4개 이상일 때, 넘치면 가로 스크롤
 *   탭 수에 맞는 쪽을 직접 고르도록 필수로 받습니다. (넘기지 않으면 타입 오류)
 * - 크기: 높이 40, 좌우 여백 16이 들어 있습니다. 구분선도 좌우 16 안쪽에 그립니다.
 *   scroll에서는 구분선이 탭과 함께 움직여서, 탭이 화면 밖으로 이어져도 모든 탭 밑에 선이 이어집니다.
 *   여백을 안쪽에 둔 건 scroll일 때 탭이 화면 끝까지 밀려 나가게 하기 위해서입니다. (바깥 여백 안에 넣으면 16 지점에서 잘립니다)
 *   그래서 화면 가장자리에서 시작하는 곳에 놓아 주세요. 이미 `px-16`인 부모 안에 꼭 넣어야 하면 `className="-mx-16"`으로 상쇄합니다.
 * - className: 바깥 위치·여백 등 배치만 조절합니다.
 *
 * 같은 목록의 보기 방식(목록 · 지도)만 바꿀 때는 탭이 아니라 `SegmentControl`을 씁니다. (Figma Usage guide)
 *
 * @example
 * <TabBar
 *   items={[
 *     { value: 'listing', label: '매물', count: 12 },
 *     { value: 'review', label: '리뷰', count: 5 },
 *     { value: 'content', label: '콘텐츠' },
 *   ]}
 *   value={tab}
 *   onChange={handleChangeTab}
 *   layout="fill"
 * />
 */
import { ScrollView, View } from 'react-native';

import { color } from '@/constants/colors';
import { Tab } from '@/shared/components/Tab';

export type TabBarLayout = 'fill' | 'scroll';

export type TabBarItem<T extends string> = {
  value: T;
  label: string;
  /** 넘기면 이름 오른쪽에 항목 수를 붙입니다. */
  count?: number | string;
};

export type TabBarProps<T extends string> = {
  items: TabBarItem<T>[];
  value: T;
  onChange: (value: T) => void;
  /** fill: 2~3개를 균등 분할 / scroll: 4개 이상을 간격 20으로 나열(넘치면 가로 스크롤). 직접 골라야 합니다. */
  layout: TabBarLayout;
  /** 바깥 위치 등 배치용 클래스 (예: "mt-12"). 크기·여백·색은 바꾸지 않습니다. */
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
};

export const TabBar = <T extends string>(props: TabBarProps<T>) => {
  const { items, value, onChange, layout, className, testID, accessibilityLabel } = props;

  const tabs = items.map((item) => (
    <Tab
      key={item.value}
      label={item.label}
      count={item.count}
      state={item.value === value ? 'selected' : 'default'}
      onPress={() => onChange(item.value)}
      className={layout === 'fill' ? 'flex-1' : 'shrink-0'}
    />
  ));

  // 구분선은 좌우 16 안쪽. 선택된 탭의 표시선이 그 위에 겹쳐 보이도록 탭보다 먼저 그립니다.
  // scroll에서는 탭이 담긴 스크롤 안쪽에 그려서, 탭이 밀려 나가도 모든 탭 밑으로 선이 이어집니다.
  const divider = (
    <View
      className="absolute bottom-0 left-16 right-16 h-px"
      style={{ backgroundColor: color.border.disabled, pointerEvents: 'none' }}
    />
  );

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      className={`h-[40px] ${className ?? ''}`}
    >
      {layout === 'fill' ? (
        <View className="h-[40px] flex-row px-16">
          {divider}
          {tabs}
        </View>
      ) : (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          className="grow-0"
          contentContainerClassName="grow px-16"
        >
          {divider}
          <View className="flex-row gap-20">{tabs}</View>
        </ScrollView>
      )}
    </View>
  );
};
