/**
 * MyReviewRow - MY 화면 「내가 쓴 찐빵」의 후기 한 줄 (Figma: myReviewRow)
 *
 * @description 제목 옆에 게시 상태 뱃지를, 아래 줄에 날짜·조회 수·좋아요 수를 보여 줍니다. 아래쪽에 구분선이 있습니다.
 * - status: published(게시중) / reviewing(검수 중) / rejected(반려). 뱃지는 색과 글자를 함께 써서 색만으로 구분하지 않습니다.
 * - likeCount: 0이면 좋아요 수를 숨깁니다 (ReviewRow와 같은 규칙)
 *
 * @example
 * <MyReviewRow title="가좌동 신축 원룸 추천해요" status="published" date="2024.02.15"
 *   viewCount={45} likeCount={2} onPress={handleOpenReview} />
 */
import { Pressable, Text, View } from 'react-native';

import { color } from '@/constants/colors';
import { Icon } from '@/shared/components/Icon';

export type MyReviewStatus = 'published' | 'reviewing' | 'rejected';

export type MyReviewRowProps = {
  title: string;
  status: MyReviewStatus;
  /** 작성일 (예: 2024.02.15) */
  date: string;
  viewCount: number;
  likeCount: number;
  onPress: () => void;
};

const STATUS_BADGE: Record<MyReviewStatus, { label: string; background: string; text: string }> = {
  published: { label: '게시중', background: 'bg-surface-successSubtle', text: 'text-text-success' },
  reviewing: { label: '검수 중', background: 'bg-surface-warningSubtle', text: 'text-text-warning' },
  rejected: { label: '반려', background: 'bg-surface-dangerSubtle', text: 'text-text-danger' },
};

const formatCount = (count: number) => count.toLocaleString('ko-KR');

export const MyReviewRow = (props: MyReviewRowProps) => {
  const { title, status, date, viewCount, likeCount, onPress } = props;
  const badge = STATUS_BADGE[status];
  const hasLikes = likeCount > 0;

  const accessibilityLabel = [
    title,
    badge.label,
    date,
    `조회 ${formatCount(viewCount)}`,
    hasLikes ? `좋아요 ${formatCount(likeCount)}` : undefined,
  ]
    .filter(Boolean)
    .join(', ');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      className="gap-6 border-b border-border-disabled py-12 active:bg-background-graySubtler"
    >
      <View className="flex-row items-center gap-8">
        <Text numberOfLines={1} className="typo-KR_Body_14_SB shrink text-text-01">
          {title}
        </Text>
        <View className={`rounded-6 px-6 py-2 ${badge.background}`}>
          <Text className={`typo-KR_Body_12_R ${badge.text}`}>{badge.label}</Text>
        </View>
      </View>

      <View className="flex-row items-center gap-10">
        <Text className="typo-KR_Body_12_R text-text-04">{date}</Text>
        <View className="flex-row items-center gap-[3px]">
          <Icon name="eye" size={14} color={color.icon.icGrayLight} />
          <Text className="typo-KR_Body_12_R text-text-04">{formatCount(viewCount)}</Text>
        </View>
        {hasLikes && (
          <View className="flex-row items-center gap-[3px]">
            <Icon name="heart" size={14} color={color.icon.icGrayLight} />
            <Text className="typo-KR_Body_12_R text-text-04">{formatCount(likeCount)}</Text>
          </View>
        )}
      </View>
    </Pressable>
  );
};
