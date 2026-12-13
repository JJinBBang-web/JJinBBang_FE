/**
 * ActivitySummary - 내 활동 숫자 세 가지 (Figma: activitySummary)
 *
 * @example
 * <ActivitySummary reviewCount={3} likeCount={59} viewCount={407} />
 */
import { Text, View } from 'react-native';

export type ActivitySummaryProps = {
  reviewCount: number;
  likeCount: number;
  viewCount: number;
};

type ActivityItemProps = {
  label: string;
  count: number;
};

const ActivityItem = (props: ActivityItemProps) => {
  const { label, count } = props;

  return (
    <View className="flex-1 items-center">
      <Text className="typo-KR_Headline_20_B text-text-01">{count.toLocaleString()}</Text>
      <Text className="typo-KR_Body_12_R text-text-02">{label}</Text>
    </View>
  );
};

const Divider = () => <View className="h-[28px] w-px bg-background-graySubtle" />;

export const ActivitySummary = (props: ActivitySummaryProps) => {
  const { reviewCount, likeCount, viewCount } = props;

  return (
    <View className="h-[72px] flex-row items-center rounded-12 bg-background-graySubtler">
      <ActivityItem label="작성한 후기" count={reviewCount} />
      <Divider />
      <ActivityItem label="받은 좋아요" count={likeCount} />
      <Divider />
      <ActivityItem label="조회수" count={viewCount} />
    </View>
  );
};
