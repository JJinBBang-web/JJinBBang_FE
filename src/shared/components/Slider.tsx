/**
 * Slider - 찐빵 ver.2 슬라이더 (Figma: priceRangeSlider)
 *
 * @description 값의 범위를 끌어서 정하는 컨트롤입니다. 관심목록 필터(월세 · 보증금)에 씁니다.
 * 위쪽에 고른 값을 글자로 보여 주고, 막대 아래에 눈금 라벨(최소 · 중간 · 최대)이 놓입니다. props 이름과 값은 Figma variant 이름을 따릅니다.
 * - type
 *   - range: 최소 · 최대 두 손잡이. 값은 `[최소, 최대]` (기본)
 *   - single: 최대 한 손잡이. 값은 숫자 하나이고, 막대는 왼쪽 끝부터 손잡이까지 칠해집니다.
 * - state: default / dragging. 보통은 넘기지 않습니다. 끄는 동안 끄는 손잡이가 주황 테두리(2)로 강조되는 것은 자동입니다.
 *   문서·스토리에서 고정해 보여줄 때만 `state="dragging"`을 넘기세요. (최대 손잡이가 강조됩니다)
 * - min / max / step: 값의 범위와 한 칸 크기. 손잡이는 step 단위로 움직입니다. step 기본 1
 * - valueText: 위쪽에 보이는 값 글자 (Figma `[값 텍스트]`). 예) "월세 40만원 이하". 없으면 보이지 않습니다.
 * - tickLabels: 눈금 라벨 `[최소, 중간, 최대]` (기본 ["최소", "중간", "최대"]). 끝 라벨은 눈금 가운데 기준이라
 *   길면 바깥으로 삐져나가니 짧게 쓰세요.
 * - 값은 쓰는 쪽에서 들고 있다가 `value`로 넘기고, 끄는 동안 `onValueChange`로 새 값을 받습니다. (제어 컴포넌트)
 * - 너비는 부모를 채웁니다. (Figma 343) 바깥 위치는 `className`으로 조절합니다.
 *
 * 막대의 빈 곳을 누르면 가까운 손잡이가 그 자리로 오고, 누른 채로 끌 수도 있습니다.
 * range에서 두 손잡이가 같은 값에 겹쳐 있으면, 왼쪽으로 끌면 최소 · 오른쪽으로 끌면 최대 손잡이가 움직입니다.
 * 아직 없는 것: 웹 키보드(화살표) 조작. 스크린리더는 손잡이마다 증가/감소 동작을 지원합니다.
 *
 * @example
 * <Slider
 *   min={0}
 *   max={50}
 *   value={rent}
 *   onValueChange={setRent}
 *   valueText={`월세 ${rent[0]}~${rent[1]}만원`}
 *   tickLabels={['0원', '25만원', '50만원']}
 * />
 * <Slider type="single" min={0} max={50} value={deposit} onValueChange={setDeposit} valueText="40만원 이하" />
 */
import { useRef, useState } from 'react';

import { PanResponder, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { shadows } from '@/constants/shadows';

export type SliderType = 'range' | 'single';
export type SliderState = 'default' | 'dragging';

type Thumb = 'min' | 'max';

type SliderBaseProps = {
  min: number;
  max: number;
  /** 한 칸 크기. 기본 1 */
  step?: number;
  /** 위쪽에 보이는 값 글자 (Figma `[값 텍스트]`) */
  valueText?: string;
  /** 눈금 라벨 [최소, 중간, 최대] */
  tickLabels?: [string, string, string];
  /** 문서·스토리에서 상태를 고정해 보여줄 때만 넘깁니다. 끄는 동안은 자동으로 dragging이 됩니다. */
  state?: SliderState;
  /** 바깥 위치 등 배치용 클래스 (예: "mt-16") */
  className?: string;
  testID?: string;
  /** 스크린리더 안내의 앞부분 (예: "월세") */
  accessibilityLabel?: string;
};

type RangeSliderProps = {
  type?: 'range';
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
};

type SingleSliderProps = {
  type: 'single';
  value: number;
  onValueChange: (value: number) => void;
};

export type SliderProps = SliderBaseProps & (RangeSliderProps | SingleSliderProps);

/** 손잡이 지름 */
const THUMB_SIZE = 24;
/** 막대(트랙)가 양 끝에서 안쪽으로 들어간 거리 */
const TRACK_INSET = 4;
const HIT_SLOP = { top: 10, bottom: 10, left: 10, right: 10 };
const DEFAULT_TICK_LABELS: [string, string, string] = ['최소', '중간', '최대'];
const TICKS = ['min', 'mid', 'max'] as const;

const clamp = (value: number, low: number, high: number) => Math.min(Math.max(value, low), high);

export const Slider = (props: SliderProps) => {
  const {
    min,
    max,
    step = 1,
    valueText,
    tickLabels = DEFAULT_TICK_LABELS,
    state,
    className,
    testID,
    accessibilityLabel,
  } = props;

  const [trackWidth, setTrackWidth] = useState(0);
  const [draggingThumb, setDraggingThumb] = useState<Thumb | null>(null);

  const isSingle = props.type === 'single';
  const minValue = props.type === 'single' ? min : props.value[0];
  const maxValue = props.type === 'single' ? props.value : props.value[1];

  /** 손잡이 왼쪽 끝이 움직일 수 있는 길이 (손잡이 가운데는 12 ~ 너비-12 사이를 움직임) */
  const travel = Math.max(trackWidth - THUMB_SIZE, 1);
  const toLeft = (value: number) => ((clamp(value, min, max) - min) / (max - min)) * travel;
  const toValue = (left: number) => {
    const raw = min + (left / travel) * (max - min);
    const snapped = Math.round((raw - min) / step) * step + min;
    return clamp(Number(snapped.toFixed(6)), min, max);
  };

  /** range에서는 두 손잡이가 서로 넘어가지 않게 값을 제한합니다. */
  const constrain = (thumb: Thumb, next: number) => {
    if (props.type === 'single') return next;

    return thumb === 'min' ? Math.min(next, maxValue) : Math.max(next, minValue);
  };

  /** 한 손잡이의 새 값을 쓰는 쪽에 알립니다. */
  const emit = (thumb: Thumb, next: number) => {
    if (props.type === 'single') {
      props.onValueChange(next);
      return;
    }

    const applied = constrain(thumb, next);
    props.onValueChange(thumb === 'min' ? [applied, maxValue] : [minValue, applied]);
  };

  /** 막대의 `left` 자리를 눌렀을 때 옮길 손잡이: 가까운 쪽. 거리가 같으면(겹침) 누른 쪽 방향의 손잡이 */
  const pickThumb = (left: number): Thumb => {
    if (isSingle) return 'max';

    const minDistance = Math.abs(left - toLeft(minValue));
    const maxDistance = Math.abs(left - toLeft(maxValue));
    if (minDistance === maxDistance) return left < toLeft(minValue) ? 'min' : 'max';

    return minDistance < maxDistance ? 'min' : 'max';
  };

  // PanResponder는 한 번만 만들어서, 끄는 중에도 최신 값을 읽도록 ref에 담아 둡니다.
  const latest = useRef({
    minValue,
    maxValue,
    isSingle,
    travel,
    toLeft,
    toValue,
    constrain,
    emit,
    pickThumb,
  });
  latest.current = {
    minValue,
    maxValue,
    isSingle,
    travel,
    toLeft,
    toValue,
    constrain,
    emit,
    pickThumb,
  };
  const startLeft = useRef(0);
  /** 지금 끌고 있는 손잡이. 두 손잡이가 같은 값에 겹쳐 있으면 끌기 시작 방향으로 정합니다(isPending). */
  const dragState = useRef<{ target: Thumb; isPending: boolean }>({
    target: 'max',
    isPending: false,
  });

  const [responders] = useState(() => {
    const handleMove = (gestureDx: number) => {
      const current = latest.current;

      if (dragState.current.isPending) {
        if (gestureDx === 0) return;

        // 겹친 자리에서는 왼쪽으로 끌면 최소, 오른쪽으로 끌면 최대 손잡이가 움직입니다.
        dragState.current = { target: gestureDx < 0 ? 'min' : 'max', isPending: false };
        setDraggingThumb(dragState.current.target);
      }

      current.emit(dragState.current.target, current.toValue(startLeft.current + gestureDx));
    };

    const common = {
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderTerminationRequest: () => false,
      onPanResponderMove: (_event: unknown, gesture: { dx: number }) => handleMove(gesture.dx),
      onPanResponderRelease: () => setDraggingThumb(null),
      onPanResponderTerminate: () => setDraggingThumb(null),
    };

    const createThumb = (thumb: Thumb) =>
      PanResponder.create({
        ...common,
        onPanResponderGrant: () => {
          const current = latest.current;
          const isOverlapped = !current.isSingle && current.minValue === current.maxValue;

          startLeft.current = current.toLeft(thumb === 'min' ? current.minValue : current.maxValue);
          dragState.current = { target: thumb, isPending: isOverlapped };
          setDraggingThumb(thumb);
        },
      });

    // 막대의 빈 곳을 누르면 가까운 손잡이가 그 자리로 오고, 그대로 끌 수도 있습니다.
    const track = PanResponder.create({
      ...common,
      onPanResponderGrant: (event) => {
        const current = latest.current;
        const left = clamp(event.nativeEvent.locationX - THUMB_SIZE / 2, 0, current.travel);
        const target = current.pickThumb(left);
        const next = current.toValue(left);

        current.emit(target, next);
        startLeft.current = current.toLeft(current.constrain(target, next));
        dragState.current = { target, isPending: false };
        setDraggingThumb(target);
      },
    });

    return { min: createThumb('min'), max: createThumb('max'), track };
  });

  const isMaxActive = state === 'dragging' || draggingThumb === 'max';
  const isMinActive = draggingThumb === 'min';

  const barLeft = isSingle ? TRACK_INSET : toLeft(minValue) + THUMB_SIZE / 2;
  const barRight = toLeft(maxValue) + THUMB_SIZE / 2;

  const getThumbLabel = (thumb: Thumb) => {
    const position = isSingle ? '' : thumb === 'min' ? '최소' : '최대';

    return [accessibilityLabel, position].filter(Boolean).join(' ') || undefined;
  };

  const renderThumb = (thumb: Thumb) => {
    const value = thumb === 'min' ? minValue : maxValue;
    const isActive = thumb === 'min' ? isMinActive : isMaxActive;
    // 겹치면 최대가 위에 보입니다. 겹친 자리에서 어느 손잡이를 끌지는 끌기 방향으로 정합니다.
    const zIndex = thumb === 'max' ? 2 : 1;

    return (
      <View
        key={thumb}
        {...responders[thumb].panHandlers}
        hitSlop={HIT_SLOP}
        role="slider"
        aria-label={getThumbLabel(thumb)}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={value}
        accessibilityActions={[{ name: 'increment' }, { name: 'decrement' }]}
        onAccessibilityAction={(event) => {
          const direction = event.nativeEvent.actionName === 'increment' ? 1 : -1;
          latest.current.emit(thumb, clamp(value + direction * step, min, max));
        }}
        className="absolute top-0 size-[24px] rounded-full bg-background-white"
        style={[
          shadows.flat,
          {
            left: toLeft(value),
            zIndex,
            borderWidth: isActive ? 2 : 1,
            borderColor: isActive ? color.border.primary : color.divider['02'],
          },
        ]}
      />
    );
  };

  return (
    <View testID={testID} className={`gap-8 ${className ?? ''}`}>
      {valueText ? (
        <Text className="typo-KR_Headline_16_B text-text-primary">{valueText}</Text>
      ) : null}
      <View className="h-[60px] gap-4">
        <View
          {...responders.track.panHandlers}
          className="h-[24px] justify-center"
          onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
        >
          {/* 막대 모양은 터치를 통과시켜서, 누른 자리(locationX)가 막대 줄 기준이 되게 합니다. */}
          <View
            className="absolute left-[4px] right-[4px] top-[8px] h-[8px] rounded-full bg-background-graySubtle"
            style={{ pointerEvents: 'none' }}
          />
          <View
            className="absolute top-[8px] h-[8px] rounded-full bg-surface-primary"
            style={{ left: barLeft, width: Math.max(barRight - barLeft, 0), pointerEvents: 'none' }}
          />
          {isSingle ? null : renderThumb('min')}
          {renderThumb('max')}
        </View>
        <View className="flex-1 flex-row items-center justify-between">
          {TICKS.map((tick, index) => (
            <View key={tick} className="w-[24px] items-center gap-2">
              <View className="h-[8px] w-px" style={{ backgroundColor: color.border.disabled }} />
              <Text className="typo-KR_Body_12_R w-[80px] text-center text-text-03">
                {tickLabels[index]}
              </Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  );
};
