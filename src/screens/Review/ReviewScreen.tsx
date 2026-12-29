import { useState } from 'react';

import { FlatList, View } from 'react-native';

import { useRouter } from 'expo-router';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ViewSwitchFab } from '@/features/map/components/ViewSwitchFab';
import { FeedBanner } from '@/features/review/components/FeedBanner';
import { ReviewCard } from '@/features/review/components/ReviewCard';
import { AppBar, AppBarIconAction } from '@/shared/components/AppBar';
import { Tooltip } from '@/shared/components/Tooltip';

import { LockedReviews } from './components/LockedReviews';
import { RoomTypeSheet } from './components/RoomTypeSheet';
import { useMiddleBanner } from './hooks/useMiddleBanner';
import { type Review, useReviewFeed } from './hooks/useReviewFeed';

/** 피드 중간 배너는 이 순서의 리뷰 바로 뒤에 놓입니다. */
const MIDDLE_BANNER_AFTER_INDEX = 1;
/** 미인증 사용자에게 흐리게 보여줄 리뷰 수 */
const LOCKED_REVIEW_COUNT = 2;

// TODO: 아래 화면들이 생기면 router.push로 연결합니다.
const handleStartWriting = () => {};
const handleResumeWriting = () => {};
const handleVerifySchool = () => {};
const handleOpenReview = () => {};

export const ReviewScreen = () => {
  const router = useRouter();
  const { top: safeAreaTop } = useSafeAreaInsets();
  const { reviews, isSchoolVerified, remainingDraftSteps } = useReviewFeed();
  const middleBanner = useMiddleBanner(remainingDraftSteps);

  const [hasAnsweredNo, setHasAnsweredNo] = useState(false);
  const [isRoomTypeOpen, setIsRoomTypeOpen] = useState(false);

  const handleShowMap = () => router.navigate('/map');

  const handleOpenRoomType = () => setIsRoomTypeOpen(true);
  const handleCloseRoomType = () => setIsRoomTypeOpen(false);
  const handleSelectRoomType = () => {
    setIsRoomTypeOpen(false);
    handleStartWriting();
  };

  const renderMiddleBanner = () => {
    const { bannerType, rating, handleChangeRating, handleSubmit, handleClose } = middleBanner;

    if (bannerType === 'resume' && remainingDraftSteps !== null) {
      return (
        <FeedBanner
          type="resume"
          remainingSteps={remainingDraftSteps}
          onPressResume={handleResumeWriting}
          onClose={handleClose}
        />
      );
    }
    if (bannerType === 'write') {
      return <FeedBanner type="write" onPressWrite={handleOpenRoomType} onClose={handleClose} />;
    }
    if (bannerType === 'submit' && rating) {
      return (
        <FeedBanner
          type="submit"
          rating={rating}
          onChangeRating={handleChangeRating}
          onSubmit={handleSubmit}
          onClose={handleClose}
        />
      );
    }
    if (bannerType === 'rate') {
      return <FeedBanner type="rate" onChangeRating={handleChangeRating} onClose={handleClose} />;
    }
    return null;
  };

  const renderReview = ({ item, index }: { item: Review; index: number }) => {
    const { id, ...review } = item;

    return (
      <View className="gap-16">
        <ReviewCard {...review} onPress={handleOpenReview} onPressMap={handleShowMap} />
        {index === MIDDLE_BANNER_AFTER_INDEX ? renderMiddleBanner() : null}
      </View>
    );
  };

  return (
    <View className="flex-1 bg-surface-white" style={{ paddingTop: safeAreaTop }}>
      <View className="z-10">
        <AppBar
          title="리뷰"
          hasLeading={false}
          actions={
            <AppBarIconAction
              icon="write"
              accessibilityLabel="후기 쓰기"
              onPress={handleOpenRoomType}
            />
          }
        />
        <View className="absolute right-[47px] top-[11px]" style={{ pointerEvents: 'none' }}>
          <Tooltip
            arrow="right"
            surface="white"
            text="리뷰 작성 시, "
            highlightText="25,000원"
            trailingText=" 상당의 선물이! 🎁"
          />
        </View>
      </View>

      <FlatList
        data={isSchoolVerified ? reviews : []}
        keyExtractor={(review) => review.id}
        renderItem={renderReview}
        extraData={middleBanner}
        showsVerticalScrollIndicator={false}
        contentContainerClassName="gap-16 px-16 pb-[88px]"
        ListHeaderComponent={
          hasAnsweredNo ? (
            <FeedBanner type="thanks" />
          ) : (
            <FeedBanner
              type="ask"
              onPressNo={() => setHasAnsweredNo(true)}
              onPressYes={handleOpenRoomType}
            />
          )
        }
        ListFooterComponent={
          isSchoolVerified ? null : (
            <LockedReviews
              reviews={reviews.slice(0, LOCKED_REVIEW_COUNT)}
              onPressVerify={handleVerifySchool}
            />
          )
        }
      />

      <View
        className="absolute inset-x-0 bottom-24 flex-row justify-center"
        style={{ pointerEvents: 'box-none' }}
      >
        <ViewSwitchFab view="map" onPress={handleShowMap} />
      </View>

      <RoomTypeSheet
        isOpen={isRoomTypeOpen}
        onClose={handleCloseRoomType}
        onSelect={handleSelectRoomType}
      />
    </View>
  );
};
