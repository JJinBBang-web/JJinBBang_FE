/**
 * Tooltip - 툴팁 (Figma: 03 Component/tooltip/tooltip)
 *
 * @description 짧은 안내 말풍선입니다. 말꼬리 방향은 쓰이는 두 가지만 구현했습니다.
 * (Figma의 나머지 방향과 왼쪽 아이콘은 필요할 때 추가합니다.)
 * - arrow: bottom-center(기본) / right. 말꼬리 방향 (Figma variant `arrow`)
 * - surface: black(기본, 글자 12) / white(글자 10, 그림자). Figma 리뷰 탭의 선물 안내가 white입니다
 * - text: 문구
 * - highlightText: 문구 뒤에 주황색으로 강조해 이어 붙일 글자 (선택)
 * - trailingText: 강조 글자 뒤에 이어 붙일 문구 (선택)
 * - onClose: 넘기면 오른쪽에 닫기(X)가 보입니다 (Figma의 Show close)
 *
 * 위치는 지정하지 않습니다. 화면에서 absolute 등으로 배치하세요.
 *
 * @example
 * <Tooltip text="리뷰 쓰면 최대 " highlightText="25000원!" onClose={handleCloseTooltip} />
 * <Tooltip arrow="right" surface="white" text="리뷰 작성 시, " highlightText="25,000원" trailingText=" 상당의 선물이! 🎁" />
 */
import { Pressable, Text, View } from 'react-native';

import TooltipTail from '@/assets/icons/shared/tooltipTail.svg';
import TooltipTailRight from '@/assets/icons/shared/tooltipTailRight.svg';
import { color } from '@/constants/colors';
import { shadows } from '@/constants/shadows';

import { Icon } from './Icon';

export type TooltipArrow = 'bottom-center' | 'right';
export type TooltipSurface = 'black' | 'white';

export type TooltipProps = {
  arrow?: TooltipArrow;
  surface?: TooltipSurface;
  text: string;
  highlightText?: string;
  trailingText?: string;
  onClose?: () => void;
};

const TAIL_WIDTH = 10.3923;
const TAIL_HEIGHT = 7;
const RIGHT_TAIL_WIDTH = 9;
const RIGHT_TAIL_HEIGHT = 34;

const SURFACE_STYLE = {
  black: {
    bubble: 'bg-surface-black',
    text: 'typo-KR_Body_12_R text-text-white',
    highlight: 'text-text-primary',
    shadow: undefined,
    fill: color.surface.black,
    iconColor: color.icon.icWhite,
  },
  white: {
    bubble: 'bg-surface-white',
    text: 'typo-KR_Body_10_R text-text-01',
    highlight: 'typo-KR_Body_10_SB text-text-primary',
    shadow: shadows.floatingPanel,
    fill: color.surface.white,
    iconColor: color.icon.icDefault,
  },
} as const;

export const Tooltip = (props: TooltipProps) => {
  const {
    arrow = 'bottom-center',
    surface = 'black',
    text,
    highlightText,
    trailingText,
    onClose,
  } = props;

  const surfaceStyle = SURFACE_STYLE[surface];
  const isRight = arrow === 'right';

  return (
    <View className={isRight ? 'flex-row items-center' : 'items-center'}>
      <View
        className={`flex-row items-center justify-center gap-4 rounded-6 px-12 py-6 ${surfaceStyle.bubble}`}
        style={surfaceStyle.shadow}
      >
        <Text className={surfaceStyle.text}>
          {text}
          {highlightText ? <Text className={surfaceStyle.highlight}>{highlightText}</Text> : null}
          {trailingText}
        </Text>
        {onClose ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="닫기"
            hitSlop={8}
            onPress={onClose}
          >
            <Icon name="close" size={16} color={surfaceStyle.iconColor} />
          </Pressable>
        ) : null}
      </View>
      {isRight ? (
        <TooltipTailRight
          width={RIGHT_TAIL_WIDTH}
          height={RIGHT_TAIL_HEIGHT}
          color={surfaceStyle.fill}
        />
      ) : (
        /* 말꼬리: 원본 도형은 위쪽을 가리켜서 세로로 뒤집어 아래를 향하게 합니다. 높이 9는 Figma 슬롯 크기. */
        <View className="h-[9px]">
          <TooltipTail
            width={TAIL_WIDTH}
            height={TAIL_HEIGHT}
            color={surfaceStyle.fill}
            style={{ transform: [{ scaleY: -1 }] }}
          />
        </View>
      )}
    </View>
  );
};
