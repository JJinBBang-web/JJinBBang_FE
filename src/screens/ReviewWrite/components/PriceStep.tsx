/**
 * PriceStep - 금액 단계 (Figma: 리뷰작성_A_08·09 / 화면정의서 WRT-02 3/6 / 리뷰 확정 사항 Q3)
 *
 * @description [월세] [전세]를 고르면 그 집에 필요한 다이얼만 보여 줍니다. 반전세는 월세로 넣습니다.
 * - 월세: 보증금(100만 원 단위) · 월세(1만 원 단위) · 관리비(1만 원 단위, 0은 「없음」)
 * - 전세: 보증금을 억 · 천만 · 백만 세 다이얼로 고릅니다. 고른 금액은 위에 「1억 2,000만」처럼 다시 보여 줍니다.
 * - 다이얼은 평균 금액에서 시작하고, 다이얼을 한 번 움직이거나 직접 입력해야 금액이 정해집니다.
 * - [직접 입력]은 그 칸의 금액을 키패드로 넣는 시트를 엽니다.
 *
 * @example
 * <PriceStep draft={draft} average={average} onChange={update} />
 */
import { Pressable, Text, View } from 'react-native';

import { useAmountInput } from '@/screens/ReviewWrite/hooks/useAmountInput';
import {
  formatManwon,
  RENT_TYPE_ITEMS,
  type JeonsePrice,
  type MonthlyPrice,
  type PriceAverage,
} from '@/screens/ReviewWrite/types/price';
import type { ReviewDraft } from '@/screens/ReviewWrite/types/reviewDraft';
import { SegmentControl } from '@/shared/components/SegmentControl';

import { AmountInputSheet } from './AmountInputSheet';
import { createWheelOptions, NumberWheel } from './NumberWheel';
import { PriceAverageNotice } from './PriceAverageNotice';
import { StepTitle } from './StepTitle';

export type PriceStepProps = {
  draft: ReviewDraft;
  average: PriceAverage;
  onChange: (values: Pick<ReviewDraft, 'rentType' | 'prices'>) => void;
};

type MonthlyField = keyof MonthlyPrice;
type InputTarget = MonthlyField | 'jeonseDeposit';

/** 월세 다이얼 세 칸. 다이얼 밖의 금액은 직접 입력으로 넣습니다. */
const MONTHLY_WHEELS: {
  field: MonthlyField;
  label: string;
  options: number[];
  formatOption?: (option: number) => string;
}[] = [
  { field: 'deposit', label: '보증금(만원)', options: createWheelOptions(0, 5000, 100) },
  { field: 'rent', label: '월세(만원)', options: createWheelOptions(0, 200, 1) },
  {
    field: 'maintenanceFee',
    label: '관리비(만원)',
    options: createWheelOptions(0, 50, 1),
    formatOption: (option) => (option === 0 ? '없음' : String(option)),
  },
];

/** 전세 보증금 다이얼 세 칸. unit은 그 자리 한 칸이 뜻하는 금액(만원)입니다. */
const JEONSE_DIGITS = [
  { label: '억', unit: 10000, options: createWheelOptions(0, 20, 1) },
  { label: '천만', unit: 1000, options: createWheelOptions(0, 9, 1) },
  { label: '백만', unit: 100, options: createWheelOptions(0, 9, 1) },
] as const;

/** 억 자리는 남는 금액 전부, 나머지 자리는 0~9 한 자리입니다. */
const getDigit = (amount: number, unit: number) =>
  unit === JEONSE_DIGITS[0].unit ? Math.floor(amount / unit) : Math.floor(amount / unit) % 10;

const INPUT_TITLE: Record<InputTarget, string> = {
  deposit: '보증금 직접 입력',
  rent: '월세 직접 입력',
  maintenanceFee: '관리비 직접 입력',
  jeonseDeposit: '전세 보증금 직접 입력',
};

const DirectInputButton = (props: { label: string; onPress: () => void }) => (
  <Pressable
    accessibilityRole="button"
    accessibilityLabel={`${props.label} 직접 입력`}
    onPress={props.onPress}
    className="h-[40px] flex-1 items-center justify-center rounded-8 border border-border-inactive3 bg-surface-white"
  >
    <Text className="typo-KR_Body_14_R text-text-01">직접 입력</Text>
  </Pressable>
);

export const PriceStep = (props: PriceStepProps) => {
  const { draft, average, onChange } = props;
  const { rentType, prices } = draft;

  const monthly = prices.monthly ?? average.prices.monthly;
  const jeonse = prices.jeonse ?? average.prices.jeonse;
  const {
    target: inputTarget,
    amount: inputAmount,
    isOpen: isInputOpen,
    text: inputText,
    open: openInput,
    close: handleCloseInput,
    changeText: handleChangeInputText,
  } = useAmountInput<InputTarget>();

  const changeMonthly = (values: Partial<MonthlyPrice>) =>
    onChange({ rentType, prices: { ...prices, monthly: { ...monthly, ...values } } });

  const changeJeonse = (values: JeonsePrice) =>
    onChange({ rentType, prices: { ...prices, jeonse: values } });

  /** 한 자리만 바꾸고 나머지 자리(직접 입력한 50만 원 같은 끝자리 포함)는 그대로 둡니다. */
  const changeJeonseDigit = (unit: number, digit: number) =>
    changeJeonse({ deposit: jeonse.deposit + (digit - getDigit(jeonse.deposit, unit)) * unit });

  const handleSubmitInput = () => {
    if (inputTarget === undefined || inputAmount === undefined) return;
    if (inputTarget === 'jeonseDeposit') changeJeonse({ deposit: inputAmount });
    else changeMonthly({ [inputTarget]: inputAmount });
    handleCloseInput();
  };

  const roomTypeText = draft.roomType && draft.roomType !== '기타' ? `${draft.roomType} ` : '';

  return (
    <View className="gap-32">
      <StepTitle
        title={['', '얼마', '였나요?']}
        description={`${average.areaName} ${roomTypeText}평균으로 시작했어요. 실제와 다르다면 바꿔주세요.`}
      />

      <View className="gap-24">
        <PriceAverageNotice average={average} rentType={rentType} />

        <SegmentControl
          accessibilityLabel="계약 형태"
          items={RENT_TYPE_ITEMS}
          value={rentType}
          onChange={(nextRentType) => onChange({ rentType: nextRentType, prices })}
        />

        {rentType === 'monthly' ? (
          <>
            <View className="flex-row gap-8">
              {MONTHLY_WHEELS.map(({ field, label, options, formatOption }) => (
                <NumberWheel
                  key={field}
                  label={label}
                  value={monthly[field]}
                  options={options}
                  formatOption={formatOption}
                  onChange={(amount) => changeMonthly({ [field]: amount })}
                />
              ))}
            </View>
            <View className="flex-row gap-8">
              {MONTHLY_WHEELS.map(({ field, label }) => (
                <DirectInputButton
                  key={field}
                  label={label.replace('(만원)', '')}
                  onPress={() => openInput(field, monthly[field])}
                />
              ))}
            </View>
          </>
        ) : (
          <>
            <View className="gap-12">
              <Text className="typo-KR_Body_16_SB text-center text-text-01">
                {`전세 보증금 ${formatManwon(jeonse.deposit)}`}
              </Text>
              <View className="flex-row gap-8">
                {JEONSE_DIGITS.map(({ label, unit, options }) => (
                  <NumberWheel
                    key={unit}
                    label={`전세 보증금 ${label} 자리`}
                    isLabelVisible={false}
                    value={getDigit(jeonse.deposit, unit)}
                    options={options}
                    formatOption={(digit) => `${digit}${label}`}
                    onChange={(digit) => changeJeonseDigit(unit, digit)}
                  />
                ))}
              </View>
            </View>
            <View className="flex-row">
              <DirectInputButton
                label="전세 보증금"
                onPress={() => openInput('jeonseDeposit', jeonse.deposit)}
              />
            </View>
          </>
        )}

        <Text className="typo-KR_Body_12_R text-text-03">
          위아래로 조정하거나 직접 입력할 수 있어요.
        </Text>
      </View>

      <AmountInputSheet
        isOpen={isInputOpen}
        title={inputTarget ? INPUT_TITLE[inputTarget] : ''}
        text={inputText}
        onChangeText={handleChangeInputText}
        onSubmit={handleSubmitInput}
        onClose={handleCloseInput}
      />
    </View>
  );
};
