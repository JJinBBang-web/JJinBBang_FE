/**
 * LockedReviews - 학교 미인증 사용자에게 보이는 흐린 리뷰와 인증 유도 카드 (Figma: SCR 리뷰 탭_01)
 *
 * @description 카드 전체(테두리까지)를 흐리게 덮습니다. ReviewCard의 isBlurred는 카드 본문만 흐려서 여기서는 쓰지 않습니다.
 * 흐린 카드는 누를 수 없고 스크린리더도 읽지 않습니다.
 *
 * @example
 * <LockedReviews reviews={reviews.slice(0, 2)} onPressVerify={handleVerifySchool} />
 */
import { useRef } from 'react';

import { View } from 'react-native';

import { BlurTargetView, BlurView } from 'expo-blur';

import { ReviewCard } from '@/features/review/components/ReviewCard';
import type { Review } from '@/screens/Review/hooks/useReviewFeed';

import { VerifyPromptCard } from './VerifyPromptCard';

export type LockedReviewsProps = {
  reviews: Review[];
  onPressVerify: () => void;
};

const BLUR_INTENSITY = 20;
// BlurView는 NativeWind className을 받지 않아 style로 넘깁니다. 카드 테두리 바깥까지 번지도록 8씩 넓힙니다.
const BLUR_FILL = { position: 'absolute', top: -8, right: -8, bottom: -8, left: -8 } as const;

export const LockedReviews = (props: LockedReviewsProps) => {
  const { reviews, onPressVerify } = props;

  /** Android는 흐리게 할 대상을 직접 알려줘야 합니다. */
  const blurTargetRef = useRef<View | null>(null);

  return (
    <View>
      <View aria-hidden style={{ pointerEvents: 'none' }}>
        <BlurTargetView ref={blurTargetRef}>
          <View className="gap-16">
            {reviews.map(({ id, ...review }) => (
              <ReviewCard key={id} {...review} />
            ))}
          </View>
        </BlurTargetView>
        <BlurView
          intensity={BLUR_INTENSITY}
          tint="light"
          blurTarget={blurTargetRef}
          blurMethod="dimezisBlurView"
          style={BLUR_FILL}
        />
      </View>
      <View className="absolute inset-x-0 top-12 items-center">
        <VerifyPromptCard onPressVerify={onPressVerify} />
      </View>
    </View>
  );
};
