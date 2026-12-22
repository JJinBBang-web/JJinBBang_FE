/**
 * RecommendStep - 추천 단계 (Figma 토대: WRT-02 후기 작성 / 6/6 추천 / 화면정의서 WRT-02-6)
 *
 * @description 좋아요·보통이에요·별로예요 중 하나를 고릅니다. 이 값이 후기의 평가 뱃지가 됩니다.
 *
 * @example
 * <RecommendStep draft={draft} onChange={update} />
 */
import { View } from 'react-native';

import type { ReviewDraft } from '@/screens/ReviewWrite/types/reviewDraft';
import type { RatingType } from '@/shared/components/rating';
import { RatingOption } from '@/shared/components/RatingOption';

import { StepTitle } from './StepTitle';

const RATINGS: RatingType[] = ['good', 'neutral', 'bad'];

export type RecommendStepProps = {
  draft: ReviewDraft;
  onChange: (values: Pick<ReviewDraft, 'rating'>) => void;
};

export const RecommendStep = (props: RecommendStepProps) => {
  const { draft, onChange } = props;

  return (
    <View className="gap-32">
      <StepTitle
        title={['', '이 집을 추천하나요?', '']}
        description="내 경험에 가장 가까운 하나를 골라주세요."
      />
      <View accessibilityRole="radiogroup" accessibilityLabel="추천 여부" className="flex-row justify-between">
        {RATINGS.map((rating) => (
          <RatingOption
            key={rating}
            type={rating}
            state={draft.rating === rating ? 'selected' : undefined}
            onPress={() => onChange({ rating })}
          />
        ))}
      </View>
    </View>
  );
};
