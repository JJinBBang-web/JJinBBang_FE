/**
 * BottomCTA - 화면 하단 고정 버튼 영역 (Figma: 03 Component/button/bottomCTA)
 *
 * @description 작성·진행·제출 등 화면의 주요 행동을 담습니다.
 * - layout: single(완료·제출) / horizontal(이전·다음, 보조 버튼이 좁게) / vertical(선택지 2개)
 * - primary: 주 버튼. 비활성은 `state: 'disabled'`
 * - secondary: 보조 버튼 (horizontal·vertical에서 필수). `type`은 secondary / outline
 * - safeArea: 하단 안전 영역 여백. 바텀시트처럼 바깥에서 이미 처리하면 끕니다.
 *
 * @example
 * <BottomCTA layout="single" primary={{ text: '제출', onPress: handleSubmit }} />
 * <BottomCTA
 *   layout="horizontal"
 *   primary={{ text: '다음', onPress: handleNext }}
 *   secondary={{ text: '이전', onPress: handlePrev }}
 * />
 */
import { View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button, type ButtonProps } from './Button';

type CtaButton = Pick<ButtonProps, 'text' | 'onPress' | 'state'>;
type CtaSecondaryButton = CtaButton & { type?: 'secondary' | 'outline' };

export type BottomCTAProps = {
  primary: CtaButton;
  safeArea?: boolean;
} & (
  | { layout?: 'single'; secondary?: never }
  | { layout: 'horizontal' | 'vertical'; secondary: CtaSecondaryButton }
);

export const BottomCTA = (props: BottomCTAProps) => {
  const { layout = 'single', primary, secondary, safeArea: hasSafeArea = true } = props;
  const { bottom } = useSafeAreaInsets();

  return (
    <View className="bg-surface-white" style={{ paddingBottom: hasSafeArea ? bottom : 0 }}>
      {layout === 'horizontal' && secondary ? (
        <View className="flex-row gap-8 px-16 py-12">
          <Button type="secondary" {...secondary} size="xlarge" className="w-[104px]" />
          <Button {...primary} size="xlarge" type="primary" className="flex-1" />
        </View>
      ) : (
        <View className="gap-12 px-16 py-12">
          <Button {...primary} size="xlarge" type="primary" className="w-full" />
          {secondary ? (
            <Button type="secondary" {...secondary} size="xlarge" className="w-full" />
          ) : null}
        </View>
      )}
    </View>
  );
};
