/**
 * MyReviewSection - MY 화면의 「내가 쓴 찐빵」 구역 (화면정의서 MY-01 ⑤, MY-01-1)
 *
 * @description 최근 후기 목록과 「후기 작성하기」 버튼을 보여 줍니다.
 * 쓴 후기가 없으면 목록 대신 「아직 쓴 후기가 없어요」 안내와 「후기 쓰기」 버튼을 보여 줍니다.
 *
 * @example
 * <MyReviewSection reviews={data.recentReviews} onPressReview={handleOpenReview}
 *   onPressMore={handleOpenMyReviews} onPressWrite={handleWriteReview} />
 */
import { View } from 'react-native';

import { MyReviewRow } from '@/features/profile/components/MyReviewRow';
import type { MyReview } from '@/screens/MyPage/types/myPage';
import { Button } from '@/shared/components/Button';
import { EmptyState } from '@/shared/components/EmptyState';
import { Icon } from '@/shared/components/Icon';
import { SectionHeader } from '@/shared/components/SectionHeader';

export type MyReviewSectionProps = {
  reviews: MyReview[];
  onPressReview: (reviewId: string) => void;
  onPressMore: () => void;
  onPressWrite: () => void;
};

export const MyReviewSection = (props: MyReviewSectionProps) => {
  const { reviews, onPressReview, onPressMore, onPressWrite } = props;

  return (
    <View className="px-16 py-20">
      <SectionHeader title="내가 쓴 찐빵" onPressMore={onPressMore} />

      {reviews.length === 0 ? (
        <EmptyState
          icon="documentText"
          title="아직 쓴 후기가 없어요"
          description="내가 살았던 집 이야기를 남겨보세요"
          button={{
            text: '후기 쓰기',
            leftIcon: (contentColor) => <Icon name="plus" size={16} color={contentColor} />,
            onPress: onPressWrite,
          }}
        />
      ) : (
        <>
          {reviews.map((review) => (
            <MyReviewRow
              key={review.id}
              title={review.title}
              status={review.status}
              date={review.date}
              viewCount={review.viewCount}
              likeCount={review.likeCount}
              onPress={() => onPressReview(review.id)}
            />
          ))}
          <Button
            size="large"
            type="primary-line"
            text="후기 작성하기"
            leftIcon={(contentColor) => <Icon name="plus" size={20} color={contentColor} />}
            onPress={onPressWrite}
            className="mt-12 w-full"
          />
        </>
      )}
    </View>
  );
};
