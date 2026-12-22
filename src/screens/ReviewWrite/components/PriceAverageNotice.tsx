/**
 * PriceAverageNotice - 다이얼 시작값이 어디서 왔는지 알려 주는 안내 상자 (Figma: 리뷰작성_A_08 「가좌동 평균」 상자)
 *
 * @description 「가좌동 평균 보증금 300만 월세 33만 관리비 6만」처럼 출처와 금액을 함께 보여 줍니다.
 * 월세면 보증금·월세·관리비를, 전세면 전세 보증금을 보여 줍니다.
 *
 * @example
 * <PriceAverageNotice average={average} rentType="monthly" />
 */
import { Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { formatManwon, type PriceAverage, type RentType } from '@/screens/ReviewWrite/types/price';
import { Icon } from '@/shared/components/Icon';

export type PriceAverageNoticeProps = {
  average: PriceAverage;
  rentType: RentType;
};

const describeAverage = ({ prices }: PriceAverage, rentType: RentType) => {
  if (rentType === 'jeonse') return `전세 ${formatManwon(prices.jeonse.deposit)}`;
  const { deposit, rent, maintenanceFee } = prices.monthly;
  return `보증금 ${formatManwon(deposit)} 월세 ${formatManwon(rent)} 관리비 ${formatManwon(maintenanceFee)}`;
};

export const PriceAverageNotice = (props: PriceAverageNoticeProps) => {
  const { average, rentType } = props;

  return (
    <View className="flex-row items-center gap-4 rounded-12 border border-divider-02 bg-background-graySubtler p-12">
      <Icon name="circleInfo-fill" size={20} color={color.icon.icInformation} />
      <View className="flex-1 flex-row flex-wrap gap-x-8">
        <Text className="typo-KR_Body_14_R text-text-information">{`${average.areaName} 평균`}</Text>
        <Text className="typo-KR_Body_14_R text-text-01">{describeAverage(average, rentType)}</Text>
      </View>
    </View>
  );
};
