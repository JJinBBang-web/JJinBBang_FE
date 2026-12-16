/**
 * TipBox - 콘텐츠 본문 꿀팁 상자 (Figma: tipBox)
 *
 * @description 본문에서 강조할 꿀팁을 담습니다. 너비는 부모에 맞춰 늘어나고 높이는 내용에 맞춰집니다.
 *
 * @example
 * <TipBox title="💡 꿀팁" content="계약 전 사진과 동영상을 최대한 많이 찍어두세요." />
 */
import { Text, View } from 'react-native';

export type TipBoxProps = {
  title: string;
  content: string;
};

export const TipBox = (props: TipBoxProps) => {
  const { title, content } = props;

  return (
    <View className="w-full gap-6 rounded-8 border-l-[3px] border-border-primary bg-surface-primarySubtle px-16 py-[14px]">
      <Text className="font-pretendard text-[14px] font-semibold leading-[20px] tracking-[0.2px] text-text-primary">
        {title}
      </Text>
      <Text className="font-pretendard text-[15px] leading-[22px] tracking-[0.14px] text-text-01">
        {content}
      </Text>
    </View>
  );
};
