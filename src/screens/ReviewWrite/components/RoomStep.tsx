/**
 * RoomStep - 방 정보 단계 (Figma: 리뷰작성_A_03 / 화면정의서 WRT-02-2)
 *
 * @description 방 유형은 꼭 골라야 하고, 층수와 크기는 고르지 않아도 됩니다.
 *
 * @example
 * <RoomStep draft={draft} onChange={update} />
 */
import { View } from 'react-native';

import {
  FLOORS,
  ROOM_SIZES,
  ROOM_TYPES,
  type ReviewDraft,
} from '@/screens/ReviewWrite/types/reviewDraft';

import { ChoiceChipSection } from './ChoiceChipSection';
import { StepTitle } from './StepTitle';

export type RoomStepProps = {
  draft: ReviewDraft;
  onChange: (values: Pick<ReviewDraft, 'roomType' | 'floor' | 'roomSize'>) => void;
};

export const RoomStep = (props: RoomStepProps) => {
  const { draft, onChange } = props;

  return (
    <View className="gap-32">
      <StepTitle title={['', '어떤 방', '이었어요?']} description="기억나는 대로 선택해주세요." />
      <View className="gap-24">
        <ChoiceChipSection
          label="방 유형"
          options={ROOM_TYPES}
          value={draft.roomType}
          onChange={(roomType) => onChange({ roomType })}
        />
        <ChoiceChipSection
          label="층수"
          options={FLOORS}
          value={draft.floor}
          onChange={(floor) => onChange({ floor })}
        />
        <ChoiceChipSection
          label="크기"
          options={ROOM_SIZES}
          value={draft.roomSize}
          onChange={(roomSize) => onChange({ roomSize })}
        />
      </View>
    </View>
  );
};
