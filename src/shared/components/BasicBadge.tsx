/**
 * BasicBadge - 기본 뱃지 (Figma: 03 Component/badge/Basic badge)
 *
 * @description 짧은 라벨을 상자로 보여줍니다. 지금은 `type=outline` · `color=primary`(흰 배경 · 주황 테두리 · 주황 글자)만 지원합니다.
 * props 이름과 값은 Figma variant를 그대로 씁니다.
 * - label: 보이는 글자
 * - size: small(글자 12) / large(글자 14). 기본 small
 * - Figma에는 type(solid · solid-pastel), color(secondary · danger · success · information · gray · warning),
 *   size=review도 있습니다. 그 색은 용도 토큰(`badge/*`, `tag/*`)이 colors.ts에 아직 없어 만들지 않았습니다.
 *   토큰이 생기면 `type` · `color` props를 추가합니다. 기본값이 지금 모양이라 기존 사용처는 바뀌지 않습니다.
 * - 크기: Figma는 테두리를 안쪽에 그려서 small 39×22, large 52×29처럼 테두리가 크기에 들어갑니다.
 *   같은 크기가 되도록 테두리를 안쪽에 겹쳐 그립니다. (글꼴이 달라 가로는 1 안팎으로 다를 수 있음)
 * - 여러 개를 나란히 놓을 때는 가로·세로 간격이 4입니다. (Figma 가이드)
 *   간격은 쓰는 쪽에서 `flex-row flex-wrap gap-4`로 감싸 주세요.
 * - 글자 폭만큼만 차지합니다(`self-start`). 배치용 `className`은 받지 않으니, 위치는 감싸는 쪽에서 정해 주세요.
 *
 * 후기의 평가(추천해요 · 보통이에요 · 비추천해요)를 보여줄 때는 `RatingBadge`를 씁니다.
 *
 * @example
 * <BasicBadge label="신규" />
 * <BasicBadge size="large" label="학교인증" />
 * <View className="flex-row flex-wrap gap-4">
 *   <BasicBadge label="채광" />
 *   <BasicBadge label="조용함" />
 * </View>
 */
import { Text, View } from 'react-native';

export type BasicBadgeSize = 'small' | 'large';

export type BasicBadgeProps = {
  label: string;
  size?: BasicBadgeSize;
};

/** 사이즈별 안쪽 여백과 글자 (값은 src/constants 토큰에서 옴) */
const SIZE_STYLE = {
  small: { container: 'px-6 py-2', text: 'typo-KR_Body_12_R' },
  large: { container: 'px-10 py-4', text: 'typo-KR_Body_14_R' },
} as const;

export const BasicBadge = (props: BasicBadgeProps) => {
  const { label, size = 'small' } = props;
  const sizeStyle = SIZE_STYLE[size];

  return (
    <View
      className={`self-start items-center justify-center rounded-6 bg-surface-white ${sizeStyle.container}`}
    >
      {/* 테두리는 레이아웃 크기에 들어가지 않게 안쪽에 겹쳐 그립니다. (Figma의 안쪽 선 방식) */}
      <View
        className="absolute inset-0 rounded-6 border border-border-primary"
        style={{ pointerEvents: 'none' }}
      />
      <Text numberOfLines={1} className={`${sizeStyle.text} text-center text-text-primary`}>
        {label}
      </Text>
    </View>
  );
};
