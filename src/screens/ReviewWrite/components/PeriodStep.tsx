/**
 * PeriodStep - 거주 시기 단계 (Figma: 리뷰작성_A_04 / 화면정의서 WRT-02-4)
 *
 * @description 마지막으로 산 시점을 하나 고릅니다.
 *
 * @example
 * <PeriodStep draft={draft} onChange={update} />
 */
import { View } from 'react-native';

import { LIVING_PERIODS, type ReviewDraft } from '@/screens/ReviewWrite/types/reviewDraft';

import { ChoiceChipSection } from './ChoiceChipSection';
import { StepTitle } from './StepTitle';

export type PeriodStepProps = {
  draft: ReviewDraft;
  onChange: (values: Pick<ReviewDraft, 'livingPeriod'>) => void;
};

export const PeriodStep = (props: PeriodStepProps) => {
  const { draft, onChange } = props;

  return (
    <View className="gap-32">
      <StepTitle
        title={['이 집에 ', '언제', '까지 살았나요?']}
        description="이사 나온 시점을 기준으로 골라주세요."
      />
      <ChoiceChipSection
        label="마지막으로 거주한 시점"
        options={LIVING_PERIODS}
        value={draft.livingPeriod}
        onChange={(livingPeriod) => onChange({ livingPeriod })}
      />
    </View>
  );
};
