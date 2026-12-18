/**
 * SegmentControl - 찐빵 ver.2 세그먼트 컨트롤 (Figma: 03 Component/tab/segmentedControl)
 *
 * @description 2~3개 중 하나를 고르는 알약 모양 선택입니다. 같은 화면 안에서 보기만 바꿀 때 씁니다.
 * (목록 ↔ 지도, 리뷰 ↔ 콘텐츠처럼 같은 자리에서 내용만 바뀌는 경우. 페이지·목록 자체를 나눌 때는 `TabBar`를 씁니다.)
 * props 이름과 값은 Figma variant 이름을 따릅니다.
 * - items: 항목 2~3개. `value`는 선택값, `label`은 화면에 보이는 글자. (Figma `items` + `label1~3`)
 *   개수는 타입으로 막아서 1개나 4개 이상을 넘기면 오류입니다. 따로 변수에 담을 땐 `SegmentItems<T>` 타입을 쓰세요.
 * - value: 지금 선택된 항목의 value (Figma `selected`) / onChange: 다른 항목을 눌렀을 때 새 value로 호출
 * - size: medium(전체 높이 40, 글자 14) / small(전체 높이 34, 글자 13). 기본 medium(Figma 기본 variant)
 *   small은 바텀시트·카드 위, medium은 입력 폼 안에 씁니다.
 * - width: full(부모 너비를 항목 수만큼 똑같이 나눔) / hug(글자 길이만큼). 기본 full
 *   full은 부모가 정한 너비를 채우므로(`w-full`), 가로로 나란히 놓는 자리에서는 `width="hug"`를 쓰거나 `className`으로 너비를 정하세요.
 * - className: 바깥 배치(여백·너비 등)만 조절합니다. 색·크기는 바꾸지 않습니다.
 * - Figma에 눌림·비활성 variant가 없어서 따로 그리지 않습니다.
 *
 * @example
 * <SegmentControl
 *   items={[{ value: 'review', label: '리뷰' }, { value: 'content', label: '콘텐츠' }]}
 *   value={tab}
 *   onChange={handleChangeTab}
 *   size="small"
 *   width="hug"
 * />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';

export type SegmentItem<T extends string> = {
  value: T;
  label: string;
};

/** Figma는 옵션 수를 2개 또는 3개로만 둡니다. */
export type SegmentItems<T extends string> =
  | readonly [SegmentItem<T>, SegmentItem<T>]
  | readonly [SegmentItem<T>, SegmentItem<T>, SegmentItem<T>];

export type SegmentControlSize = 'small' | 'medium';
export type SegmentControlWidth = 'hug' | 'full';

export type SegmentControlProps<T extends string> = {
  items: SegmentItems<T>;
  value: T;
  onChange: (value: T) => void;
  size?: SegmentControlSize;
  width?: SegmentControlWidth;
  /** 바깥 배치용 클래스 (여백·너비 등). 색·크기는 바꾸지 않습니다. */
  className?: string;
  testID?: string;
  accessibilityLabel?: string;
};

/**
 * 사이즈별 레이아웃 (Tailwind 클래스, 값은 Figma에서 옴)
 * - 전체 높이 = 바깥 여백(3 · 4) × 2 + 항목 높이(28 · 32) → 34 · 40
 * - 글자는 Figma에서 텍스트 스타일 없이 값을 직접 지정한 것이라(13 · 14, 자간 없음) 타이포 토큰을 쓰지 않습니다.
 */
const SIZE_STYLE = {
  small: {
    container: 'p-[3px]',
    item: 'h-[28px] px-[14px]',
    text: 'text-[13px] leading-[18px]',
  },
  medium: {
    container: 'p-4',
    item: 'h-[32px] px-16',
    text: 'text-[14px] leading-[20px]',
  },
} as const;

const WIDTH_STYLE = {
  hug: { container: 'self-start', item: 'shrink-0' },
  full: { container: 'w-full', item: 'flex-1' },
} as const;

export const SegmentControl = <T extends string>(props: SegmentControlProps<T>) => {
  const {
    items,
    value,
    onChange,
    size = 'medium',
    width = 'full',
    className,
    testID,
    accessibilityLabel,
  } = props;

  const sizeStyle = SIZE_STYLE[size];
  const widthStyle = WIDTH_STYLE[width];
  const list: readonly SegmentItem<T>[] = items;

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      testID={testID}
      className={`flex-row rounded-full ${sizeStyle.container} ${widthStyle.container} ${className ?? ''}`}
      style={{ backgroundColor: color.background.graySubtler }}
    >
      {list.map((item) => {
        const isSelected = item.value === value;

        return (
          <Pressable
            key={item.value}
            accessibilityRole="tab"
            aria-selected={isSelected}
            onPress={() => onChange(item.value)}
            className={`items-center justify-center rounded-full ${sizeStyle.item} ${widthStyle.item}`}
            style={{ backgroundColor: isSelected ? color.surface.white : undefined }}
          >
            <Text
              numberOfLines={1}
              className={`font-pretendard ${sizeStyle.text} ${isSelected ? 'font-semibold' : 'font-medium'}`}
              style={{ color: isSelected ? color.text['01'] : color.text['03'] }}
            >
              {item.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
};
