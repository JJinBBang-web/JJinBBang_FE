/**
 * JjinbbangFace - 찐빵 얼굴 평가 아이콘 (Figma: jjinbbangFace)
 *
 * @description 찐빵 로고의 빵 모양에 표정을 넣은 3단계 평가 아이콘입니다. 기본 24×24.
 * - name: good(웃는 얼굴) / neutral(무표정) / bad(찡그린 얼굴). Figma variant `name`과 같습니다.
 * - type: default(빵 외곽선) / fill(채운 빵 + 흰 표정). Figma variant `type`과 같습니다.
 * - size: 크기(px). 모양 비율은 그대로 커집니다.
 * - color: 외곽선(default) 또는 빵 면(fill)의 색. 표정은 fill일 때 항상 흰색입니다.
 *   색은 Figma에서도 쓰는 곳(상태)마다 바꾸므로 쓰는 쪽에서 정합니다.
 *
 * @example
 * <JjinbbangFace name="good" type="fill" size={36} color={pendingColor.surface.positive} />
 */
import BadFill from '@/assets/icons/rating/bad-fill.svg';
import Bad from '@/assets/icons/rating/bad.svg';
import GoodFill from '@/assets/icons/rating/good-fill.svg';
import Good from '@/assets/icons/rating/good.svg';
import NeutralFill from '@/assets/icons/rating/neutral-fill.svg';
import Neutral from '@/assets/icons/rating/neutral.svg';
import { color as colorToken } from '@/constants/colors';
import type { RatingType } from '@/shared/components/rating';

export type JjinbbangFaceType = 'default' | 'fill';

export type JjinbbangFaceProps = {
  name: RatingType;
  type?: JjinbbangFaceType;
  /** 크기(px). 기본 24 */
  size?: number;
  /** 외곽선(default) 또는 빵 면(fill) 색. 기본 color.icon.icGray */
  color?: string;
};

const FACE = {
  good: { default: Good, fill: GoodFill },
  neutral: { default: Neutral, fill: NeutralFill },
  bad: { default: Bad, fill: BadFill },
} as const;

export const JjinbbangFace = (props: JjinbbangFaceProps) => {
  const { name, type = 'default', size = 24, color = colorToken.icon.icGray } = props;
  const Face = FACE[name][type];

  return <Face width={size} height={size} color={color} />;
};
