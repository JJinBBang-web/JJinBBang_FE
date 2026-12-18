/**
 * RatingBadge - 평가 뱃지 (Figma: 03 Component/badge/ratingBadge)
 *
 * @description 후기에서 고른 평가 하나를 보여주는 읽기 전용 알약입니다. props 이름과 값은 Figma variant를 그대로 씁니다.
 * - rating: good(좋아요) / neutral(보통이에요) / bad(별로예요). 문구는 평가에 맞게 정해지므로 `label`은 받지 않습니다.
 * - size: S(카드, 글자 12, 높이 26) / M(상세, 글자 14, 높이 33). 기본 S
 * - 색: colors.ts에 아직 없는 Figma 색은 `pendingColor`(rating.ts)에서 가져옵니다.
 * - 여러 개를 나란히 놓을 때는 쓰는 쪽에서 `flex-row` 간격을 정해 주세요.
 * - 글자 폭만큼만 차지합니다(`self-start`). 배치용 `className`은 받지 않으니, 위치는 감싸는 쪽에서 정해 주세요.
 *
 * 평가를 고르는 버튼은 `RatingOption`, 짧은 라벨 뱃지는 `BasicBadge`를 씁니다.
 *
 * @example
 * <RatingBadge rating="good" />
 * <RatingBadge rating="bad" size="M" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { pendingColor, RATING_LABEL, type RatingType } from '@/shared/components/rating';

export type RatingBadgeSize = 'S' | 'M';

export type RatingBadgeProps = {
  rating: RatingType;
  size?: RatingBadgeSize;
};

/** 사이즈별 안쪽 여백과 글자 */
const SIZE_STYLE = {
  S: { container: 'px-8 py-4', text: 'typo-KR_Body_12_SB' },
  M: { container: 'px-10 py-6', text: 'typo-KR_Body_14_SB' },
} as const;

/**
 * 평가별 색 (문구는 RATING_LABEL)
 *
 * 좋아요·별로예요의 색은 colors.ts에 아직 없어 임시 값(`pendingColor`)을 씁니다.
 * 보통이에요는 기존 토큰을 씁니다.
 */
const RATING_COLOR: Record<RatingType, { backgroundColor: string; textColor: string }> = {
  good: {
    backgroundColor: pendingColor.surface.positiveSubtle,
    textColor: pendingColor.text.positive,
  },
  neutral: { backgroundColor: color.background.graySubtle, textColor: color.text['01'] },
  bad: {
    backgroundColor: pendingColor.surface.negativeSubtle,
    textColor: pendingColor.text.negative,
  },
};

export const RatingBadge = (props: RatingBadgeProps) => {
  const { rating, size = 'S' } = props;
  const sizeStyle = SIZE_STYLE[size];
  const { backgroundColor, textColor } = RATING_COLOR[rating];

  return (
    <View
      className={`flex-row items-center self-start rounded-full ${sizeStyle.container}`}
      style={{ backgroundColor }}
    >
      <Text className={sizeStyle.text} style={{ color: textColor }}>
        {RATING_LABEL[rating]}
      </Text>
    </View>
  );
};
