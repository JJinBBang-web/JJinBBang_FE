/**
 * FeedBanner - 리뷰 피드 안에 놓이는 배너 (Figma: feedBanner)
 *
 * @description `type`은 Figma variant 이름 그대로이고, type마다 필요한 props가 다릅니다.
 * 어떤 배너를 언제 보여줄지는 화면에서 정합니다. 너비는 부모를 따라갑니다.
 * - 피드 맨 위: ask(살아본 경험 질문) → thanks(감사)
 * - 피드 중간: rate(평가 고르기) → submit(고른 평가 제출) → write(후기 쓰기 유도), 쓰던 후기가 있으면 resume(이어 쓰기)
 * 학교 인증 상태 안내는 VerifyStatusBanner를 씁니다.
 *
 * @example
 * <FeedBanner type="ask" onPressNo={handleAnswerNo} onPressYes={handleOpenRoomType} />
 * <FeedBanner type="submit" rating="good" onChangeRating={setRating} onSubmit={handleSubmit} onClose={handleClose} />
 * <FeedBanner type="resume" remainingSteps={3} onPressResume={handleResume} onClose={handleClose} />
 */
import type { ReactNode } from 'react';

import { Pressable, Text, View } from 'react-native';

import FeedBannerBackground from '@/assets/icons/review/feedBannerBackground.svg';
import FeedBannerBubble from '@/assets/icons/review/feedBannerBubble.svg';
import { color } from '@/constants/colors';
import { Button } from '@/shared/components/Button';
import { Icon } from '@/shared/components/Icon';
import type { RatingType } from '@/shared/components/rating';
import { RatingOption } from '@/shared/components/RatingOption';

type AskBannerProps = { type: 'ask'; onPressNo: () => void; onPressYes: () => void };
type ThanksBannerProps = { type: 'thanks' };
type RateBannerProps = {
  type: 'rate';
  onChangeRating: (rating: RatingType) => void;
  onClose: () => void;
};
type SubmitBannerProps = {
  type: 'submit';
  rating: RatingType;
  onChangeRating: (rating: RatingType) => void;
  onSubmit: () => void;
  onClose: () => void;
};
type WriteBannerProps = { type: 'write'; onPressWrite: () => void; onClose: () => void };
type ResumeBannerProps = {
  type: 'resume';
  /** 후기를 끝내기까지 남은 단계 수 */
  remainingSteps: number;
  onPressResume: () => void;
  onClose: () => void;
};

export type FeedBannerProps =
  | AskBannerProps
  | ThanksBannerProps
  | RateBannerProps
  | SubmitBannerProps
  | WriteBannerProps
  | ResumeBannerProps;

export type FeedBannerType = FeedBannerProps['type'];

const RATINGS: RatingType[] = ['good', 'neutral', 'bad'];

const BACKGROUND_SIZE = 146;
const BUBBLE_WIDTH = 48;
const BUBBLE_HEIGHT = 42;

type BannerFrameProps = {
  title: ReactNode;
  description: string;
  hasIllustration?: boolean;
  onClose?: () => void;
  children: ReactNode;
};

/** 배너 공통 틀 (Figma: _feedBannerBase, align=start) */
const BannerFrame = (props: BannerFrameProps) => {
  const { title, description, hasIllustration = false, onClose, children } = props;

  return (
    <View className="w-full gap-12 overflow-hidden rounded-12 bg-surface-primarySubtler p-16">
      {hasIllustration ? (
        <View className="absolute right-[-29px] top-[14px]" style={{ pointerEvents: 'none' }}>
          <FeedBannerBackground width={BACKGROUND_SIZE} height={BACKGROUND_SIZE} />
        </View>
      ) : null}

      <View className="flex-row items-start gap-8">
        <View className="flex-1 gap-4">
          <Text className="typo-KR_Headline_16_B text-text-01">{title}</Text>
          <Text className="typo-KR_Body_14_R text-text-02">{description}</Text>
        </View>
        {hasIllustration ? <FeedBannerBubble width={BUBBLE_WIDTH} height={BUBBLE_HEIGHT} /> : null}
        {onClose ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="배너 닫기"
            hitSlop={12}
            onPress={onClose}
          >
            <Icon name="close" size={20} color={color.icon.icGray} />
          </Pressable>
        ) : null}
      </View>

      {children}
    </View>
  );
};

const RatingOptions = (props: { value?: RatingType; onChange: (rating: RatingType) => void }) => {
  const { value, onChange } = props;

  return (
    <View accessibilityRole="radiogroup" className="flex-row gap-8">
      {RATINGS.map((rating) => (
        <RatingOption
          key={rating}
          type={rating}
          layout="fill"
          state={value === rating ? 'selected' : undefined}
          onPress={() => onChange(rating)}
        />
      ))}
    </View>
  );
};

const Note = (props: { text: string }) => (
  <Text className="typo-KR_Body_12_R text-text-03">{props.text}</Text>
);

export const FeedBanner = (props: FeedBannerProps) => {
  switch (props.type) {
    case 'ask':
      return (
        <BannerFrame
          hasIllustration
          title={
            <>
              <Text className="text-text-primary">자취방이나 기숙사,</Text>
              <Text className="typo-KR_Body_16_R"> 살아본 적 있나요?</Text>
            </>
          }
          description="후기 쓰면 최대 25,000원 상당 경품 추첨!"
        >
          <View className="flex-row gap-8">
            <Button
              size="large"
              type="outline"
              text="아직 없어요"
              className="flex-1"
              onPress={props.onPressNo}
            />
            <Button size="large" text="살아봤어요" className="flex-1" onPress={props.onPressYes} />
          </View>
        </BannerFrame>
      );

    case 'thanks':
      return (
        <View className="w-full items-center gap-12 rounded-12 bg-surface-primarySubtler p-16">
          <View className="h-40 w-40 items-center justify-center rounded-full bg-background-white">
            <Icon name="verifiedCheck-fill" size={24} color={color.icon.icPrimary} />
          </View>
          <View className="w-full gap-4">
            <Text className="typo-KR_Headline_16_B text-center text-text-01">
              참여해주셔서 감사합니다
            </Text>
            <Text className="typo-KR_Body_14_R text-center text-text-02">
              방 구할 때 선배들의 후기가 도움이 될 거예요
            </Text>
          </View>
        </View>
      );

    case 'rate':
      return (
        <BannerFrame
          title="지금 사는 방, 어때요?"
          description="전에 살던 자취방, 기숙사도 어떤 방이든 괜찮아요"
          onClose={props.onClose}
        >
          <RatingOptions onChange={props.onChangeRating} />
          <Note text="후기 쓰면 최대 25,000원 상당 경품 추첨!" />
        </BannerFrame>
      );

    case 'submit':
      return (
        <BannerFrame
          title="지금 사는 방, 어때요?"
          description="전에 살던 방, 기숙사도 괜찮아요"
          onClose={props.onClose}
        >
          <RatingOptions value={props.rating} onChange={props.onChangeRating} />
          <Button size="large" text="제출하기" className="w-full" onPress={props.onSubmit} />
          <Note text="평가만 남겨도 다른 학생들에게 도움이 돼요" />
        </BannerFrame>
      );

    case 'write':
      return (
        <BannerFrame
          title="평가 고마워요!"
          description="어떤 점이 좋았는지도 알려 줄래요?"
          onClose={props.onClose}
        >
          <View className="flex-row gap-8">
            <Button
              size="large"
              type="outline"
              text="다음에 할게요"
              className="flex-1"
              onPress={props.onClose}
            />
            <Button size="large" text="후기 쓰기" className="flex-1" onPress={props.onPressWrite} />
          </View>
        </BannerFrame>
      );

    case 'resume':
      return (
        <BannerFrame
          title="작성 중인 리뷰가 있어요"
          description={`${props.remainingSteps}단계만 더 쓰면 추첨으로 최대 25,000원 상당 경품을 드려요!`}
          onClose={props.onClose}
        >
          <Button size="large" text="이어 쓰기" className="w-full" onPress={props.onPressResume} />
        </BannerFrame>
      );
  }
};
