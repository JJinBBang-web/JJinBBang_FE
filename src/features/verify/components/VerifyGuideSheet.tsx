/**
 * VerifyGuideSheet - 합격증을 올리기 전에 보는 인증 기준 시트 (Figma: verifyGuideSheet)
 *
 * @example
 * <VerifyGuideSheet isOpen={isGuideOpen} onClose={handleCloseGuide} />
 */
import { Text, View } from 'react-native';

import { BottomSheet, BottomSheetButton } from '@/shared/components/BottomSheet';

export type VerifyGuideSheetProps = {
  isOpen: boolean;
  onClose: () => void;
};

type GuideSectionProps = {
  title: string;
  titleColor: string;
  items: string[];
};

const ACCEPTED_ITEMS = [
  '‘대학 이름’과 ‘합격 문구’가 보이는 합격증명서 (조회 화면 캡처도 OK)',
];

const REJECTED_ITEMS = [
  '카톡·문자·입시 사이트 캡처, 등록금 고지서',
  '정보(이름·학과·수험번호·모집단위·생년월일)를 많이 가리거나, 흐려서 알아볼 수 없는 사진',
];

const GuideSection = (props: GuideSectionProps) => {
  const { title, titleColor, items } = props;

  return (
    <View className="gap-8">
      <Text className={`typo-KR_Body_14_SB ${titleColor}`}>{title}</Text>
      <View className="gap-4">
        {items.map((item) => (
          <Text key={item} className="typo-KR_Body_14_R text-text-02">
            {item}
          </Text>
        ))}
      </View>
    </View>
  );
};

export const VerifyGuideSheet = (props: VerifyGuideSheetProps) => {
  const { isOpen, onClose } = props;

  return (
    <BottomSheet
      isOpen={isOpen}
      onClose={onClose}
      title="올리기 전에 확인해 주세요"
      subtitle="아래 기준에 맞게 올려 주시면 확인 후 인증해 드려요"
      footer={<BottomSheetButton primary={{ text: '확인', onPress: onClose }} />}
    >
      <View className="gap-12 px-16 py-10">
        <GuideSection
          title="이렇게 올려 주세요"
          titleColor="text-text-success"
          items={ACCEPTED_ITEMS}
        />
        <GuideSection
          title="이건 인증이 안 돼요"
          titleColor="text-text-danger"
          items={REJECTED_ITEMS}
        />
      </View>
    </BottomSheet>
  );
};
