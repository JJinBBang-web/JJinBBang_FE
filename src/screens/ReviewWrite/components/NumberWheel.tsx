/**
 * NumberWheel - 위아래로 굴려 숫자 하나를 고르는 다이얼 (Figma: 03 Component/action sheet/picker type=amount 의 한 칸)
 *
 * @description 세 줄이 보이고, 가운데 줄(주황 테두리)이 고른 값입니다.
 * - 굴리다 멈추면 가운데에 가장 가까운 값으로 바뀝니다. 위·아래 줄을 눌러도 그 값으로 바뀝니다.
 * - 화면 읽기 프로그램에서는 조절 막대로 읽히고, 위·아래로 쓸어 한 칸씩 바꿉니다.
 * - value가 options에 없으면(직접 입력한 2,050처럼) 그 값을 목록에 끼워 넣어 보여 줍니다.
 *
 * 값이 바뀔 때마다 목록을 새로 그려(key) 고른 값을 가운데에 다시 맞춥니다.
 * 굴리는 중에는 값을 바꾸지 않으므로, 손을 떼고 잠시 뒤 한 번만 바뀝니다.
 *
 * @example
 * <NumberWheel label="월세(만원)" value={rent} options={RENT_OPTIONS} onChange={handleChangeRent} />
 */
import { useRef } from 'react';

import {
  Pressable,
  ScrollView,
  Text,
  View,
  type AccessibilityActionEvent,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
} from 'react-native';

export type NumberWheelProps = {
  /** 다이얼 위 이름. 화면 읽기 프로그램도 이 이름으로 읽습니다. */
  label: string;
  /** 다이얼 위에 이름을 보일지 여부. 이름을 바깥에 따로 보여 줄 때 끕니다. */
  isLabelVisible?: boolean;
  value: number;
  /** 고를 수 있는 값. 작은 값부터 차례로 넣습니다. */
  options: readonly number[];
  /** 줄에 보이는 글자. 기본은 숫자 그대로 */
  formatOption?: (option: number) => string;
  onChange: (value: number) => void;
};

/** 한 줄 높이. 세 줄이 보이도록 상자 높이는 이 값의 세 배입니다. */
const ROW_HEIGHT = 40;

/** 굴리기를 멈췄다고 보는 시간. 이 시간 동안 움직임이 없으면 값을 바꿉니다. */
const SETTLE_DELAY_MS = 150;

/** min부터 max까지 step 간격의 값 목록을 만듭니다. (max 포함) */
export const createWheelOptions = (min: number, max: number, step: number) =>
  Array.from({ length: Math.floor((max - min) / step) + 1 }, (_, index) => min + index * step);

const clamp = (index: number, length: number) => Math.min(Math.max(index, 0), length - 1);

export const NumberWheel = (props: NumberWheelProps) => {
  const { label, isLabelVisible = true, value, options, formatOption = String, onChange } = props;

  const scrollRef = useRef<ScrollView>(null);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const rows = options.includes(value) ? options : [...options, value].sort((a, b) => a - b);
  const selectedIndex = rows.indexOf(value);
  const selectedOffset = selectedIndex * ROW_HEIGHT;

  const scrollToSelected = () => scrollRef.current?.scrollTo({ y: selectedOffset, animated: false });

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      const nearest = rows[clamp(Math.round(offsetY / ROW_HEIGHT), rows.length)];
      if (nearest !== value) onChange(nearest);
      else if (offsetY !== selectedOffset) scrollToSelected();
    }, SETTLE_DELAY_MS);
  };

  const handleAccessibilityAction = (event: AccessibilityActionEvent) => {
    const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;
    const next = rows[clamp(selectedIndex + direction, rows.length)];
    if (next !== value) onChange(next);
  };

  return (
    <View className="flex-1 items-center gap-12">
      {isLabelVisible ? (
        <Text className="typo-KR_Body_14_R text-center text-text-01">{label}</Text>
      ) : null}

      <View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={label}
        aria-valuetext={formatOption(value)}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={handleAccessibilityAction}
        className="h-[120px] w-full overflow-hidden rounded-12 bg-surface-graySubtlest px-6"
      >
        {/* 가운데 고른 줄 표시. 목록 뒤에 깔고 누르기는 통과시킵니다. */}
        <View className="pointer-events-none absolute left-6 right-6 top-40 h-[40px] border-y border-border-primary bg-background-white" />

        <ScrollView
          key={value}
          ref={scrollRef}
          onLayout={scrollToSelected}
          onScroll={handleScroll}
          scrollEventThrottle={16}
          snapToInterval={ROW_HEIGHT}
          decelerationRate="fast"
          nestedScrollEnabled
          showsVerticalScrollIndicator={false}
          contentContainerClassName="py-40"
        >
          {rows.map((row) => {
            const isSelected = row === value;
            return (
              <Pressable
                key={row}
                accessibilityLabel={`${label} ${formatOption(row)}`}
                onPress={() => onChange(row)}
                className="h-[40px] items-center justify-center"
              >
                <Text
                  className={
                    isSelected
                      ? 'typo-KR_Headline_20_B text-text-primary'
                      : 'typo-KR_Body_16_SB text-text-03'
                  }
                >
                  {formatOption(row)}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
    </View>
  );
};
