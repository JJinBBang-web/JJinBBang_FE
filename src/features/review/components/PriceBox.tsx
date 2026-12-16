/**
 * PriceBox - 리뷰 상세 가격 상자 (Figma: priceBox)
 *
 * @description 보증금·월세와 관리비를 한 줄로 보여 줍니다. 너비는 부모에 맞춰 늘어납니다.
 * - price: 예) "보증금 300 / 월세 35"
 * - maintenance: 관리비 문구. 없으면 숨깁니다. 예) "(관리비 5만)"
 *
 * @example
 * <PriceBox price="보증금 300 / 월세 35" maintenance="(관리비 5만)" />
 */
import { Text, View } from 'react-native';

export type PriceBoxProps = {
  price: string;
  maintenance?: string;
};

export const PriceBox = (props: PriceBoxProps) => {
  const { price, maintenance } = props;

  return (
    <View className="w-full flex-row flex-wrap items-baseline gap-x-6 rounded-12 bg-background-graySubtler px-16 py-12">
      <Text className="font-pretendard text-[18px] font-semibold leading-[26px] tracking-[-0.04px] text-text-01">
        {price}
      </Text>
      {maintenance ? (
        <Text className="font-pretendard text-[14px] leading-[20px] tracking-[0.2px] text-text-02">
          {maintenance}
        </Text>
      ) : null}
    </View>
  );
};
