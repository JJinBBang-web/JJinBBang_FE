/**
 * StepTitle - 후기 작성 단계의 큰 제목과 설명 (Figma: 리뷰작성_A 단계 제목)
 *
 * @description 제목에서 강조할 부분은 주황색으로, 필수 단계는 제목 끝에 빨간 「*」를 붙입니다.
 * - title: [앞, 강조, 뒤]로 나눈 제목. 예) ['', '어떤 방', '이었어요?']
 * - 화면 읽기 프로그램은 「*」 대신 「필수」라고 읽습니다.
 *
 * @example
 * <StepTitle title={['이 집에 ', '언제', '까지 살았나요?']} description="이사 나온 시점을 기준으로 골라주세요." />
 */
import { Text, View } from 'react-native';

export type StepTitleProps = {
  title: [before: string, highlight: string, after: string];
  description: string;
  isRequired?: boolean;
};

export const StepTitle = (props: StepTitleProps) => {
  const { title, description, isRequired = true } = props;
  const [before, highlight, after] = title;

  return (
    <View className="gap-8">
      <Text
        accessibilityRole="header"
        accessibilityLabel={`${before}${highlight}${after}${isRequired ? ', 필수' : ''}`}
        className="typo-KR_Headline_24_B text-text-01"
      >
        {before}
        <Text className="text-text-primary">{highlight}</Text>
        {after}
        {isRequired && <Text className="text-text-danger"> *</Text>}
      </Text>
      <Text className="typo-KR_Body_16_R pb-6 text-text-02">{description}</Text>
    </View>
  );
};
