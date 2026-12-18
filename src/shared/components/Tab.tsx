/**
 * Tab - 찐빵 ver.2 탭 한 칸 (Figma: 03 Component/tab/tab)
 *
 * @description 한 줄 탭(`TabBar`)의 한 칸입니다. 보통은 `TabBar`가 알아서 놓으니 직접 쓸 일은 드뭅니다.
 * props 이름과 값은 Figma variant 이름을 따릅니다.
 * - state: default(회색 글자) / selected(주황 SemiBold 글자 + 아래 표시선 2). 기본 default
 *   표시선은 선택됐을 때만 보이지만 높이는 40으로 고정이라, 선택이 바뀌어도 줄이 흔들리지 않습니다.
 * - label: 탭 이름
 * - count: 항목 수. 넘기면 이름 오른쪽에 간격 4로 붙습니다. (Figma의 `showCount` + `count`를 `count` 하나로 합쳤습니다.)
 * - 너비: 글자 폭만큼(Hug)이 기본입니다. `TabBar` 안에서 칸을 균등하게 나누려면 `className="flex-1"`을 넘깁니다.
 * - className: 바깥 배치(너비 등)만 조절합니다. 색·크기는 바꾸지 않습니다.
 * - Figma에 눌림·비활성 variant가 없어서 따로 그리지 않고 `disabled`도 받지 않습니다.
 *
 * 같은 목록의 보기 방식(목록 · 지도)만 바꿀 때는 탭이 아니라 `SegmentControl`을 씁니다. (Figma Usage guide)
 *
 * @example
 * <Tab label="매물" count={12} state="selected" onPress={handlePressListing} />
 * <Tab label="리뷰" count={5} onPress={handlePressReview} />
 */
import {
  Pressable,
  type PressableProps,
  type StyleProp,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

import { color } from '@/constants/colors';

export type TabState = 'default' | 'selected';

export type TabProps = Omit<PressableProps, 'style' | 'children' | 'disabled'> & {
  label: string;
  /** 넘기면 이름 오른쪽에 항목 수를 붙입니다. (Figma `showCount` + `count`) */
  count?: number | string;
  state?: TabState;
  /** 바깥 배치용 클래스 (예: "flex-1"). 색·크기는 바꾸지 않습니다. */
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export const Tab = (props: TabProps) => {
  const { label, count, state = 'default', className, style, ...pressableProps } = props;

  const isSelected = state === 'selected';
  const textClassName = isSelected ? 'typo-KR_Body_16_SB' : 'typo-KR_Body_16_R';
  const textColor = isSelected ? color.text.primary : color.text['03'];

  return (
    <Pressable
      accessibilityRole="tab"
      aria-selected={isSelected}
      {...pressableProps}
      className={`h-[40px] items-center justify-center self-start px-4 ${className ?? ''}`}
      style={style}
    >
      <View className="flex-row items-center gap-4">
        <Text numberOfLines={1} className={textClassName} style={{ color: textColor }}>
          {label}
        </Text>
        {count !== undefined ? (
          <Text numberOfLines={1} className={textClassName} style={{ color: textColor }}>
            {count}
          </Text>
        ) : null}
      </View>
      {isSelected ? (
        <View
          className="absolute bottom-0 left-0 right-0 h-[2px]"
          style={{ backgroundColor: color.icon.icPrimary, pointerEvents: 'none' }}
        />
      ) : null}
    </Pressable>
  );
};
