/**
 * StepIndicator - 전체 단계 중 지금 어디인지 보여주는 막대 (Figma: 03 Component/step indigator)
 *
 * @description 현재 단계만 주황색으로 표시합니다. 너비는 부모를 따라가고 단계끼리 똑같이 나눕니다.
 *
 * @example
 * <StepIndicator steps={['학교 선택', '인증', '완료']} currentStep={0} />
 */
import { Text, View } from 'react-native';

import Svg, { Path } from 'react-native-svg';

import { color } from '@/constants/colors';

export type StepIndicatorProps = {
  steps: string[];
  /** 현재 단계의 순서 (0부터) */
  currentStep: number;
};

type StepProps = {
  label: string;
  isCurrent: boolean;
  isFirst: boolean;
  isLast: boolean;
};

const ARROW_WIDTH = 18;
const STEP_HEIGHT = 40;

/** 오른쪽 화살표는 다음 단계 위에 겹쳐 그려서, 다음 단계의 왼쪽이 파인 것처럼 보입니다. */
const Step = (props: StepProps) => {
  const { label, isCurrent, isFirst, isLast } = props;
  const stepColor = isCurrent ? color.surface.primary : color.surface.graySubtle;

  return (
    <View
      aria-selected={isCurrent}
      className="flex-1 items-center justify-center"
      style={{
        height: STEP_HEIGHT,
        paddingLeft: isFirst ? 0 : ARROW_WIDTH,
        backgroundColor: stepColor,
      }}
    >
      <Text
        numberOfLines={1}
        className={`typo-KR_Body_14_SB ${isCurrent ? 'text-text-white' : 'text-text-02'}`}
      >
        {label}
      </Text>

      {isLast ? null : (
        <View className="absolute top-0" style={{ right: -ARROW_WIDTH }}>
          <Svg width={ARROW_WIDTH} height={STEP_HEIGHT}>
            <Path
              d={`M0 0 L${ARROW_WIDTH} ${STEP_HEIGHT / 2} L0 ${STEP_HEIGHT} Z`}
              fill={stepColor}
            />
          </Svg>
        </View>
      )}
    </View>
  );
};

export const StepIndicator = (props: StepIndicatorProps) => {
  const { steps, currentStep } = props;

  return (
    <View
      accessibilityLabel={`${steps.length}단계 중 ${currentStep + 1}단계`}
      className="flex-row overflow-hidden rounded-6"
    >
      {steps.map((label, index) => (
        // 앞 단계의 화살표가 뒤 단계 위에 보이도록 앞쪽일수록 위에 둡니다.
        <View key={label} className="flex-1 flex-row" style={{ zIndex: steps.length - index }}>
          <Step
            label={label}
            isCurrent={index === currentStep}
            isFirst={index === 0}
            isLast={index === steps.length - 1}
          />
        </View>
      ))}
    </View>
  );
};
