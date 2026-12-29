/**
 * ArticleBody - 콘텐츠 상세 본문
 *
 * @description 본문 블록을 받은 순서대로 간격 16으로 놓습니다. 좌우 여백은 화면에서 둡니다.
 * - blocks: heading(소제목) / paragraph(문단) / list(점 목록) / image(16:9 이미지) / tip(꿀팁 상자)
 *
 * @example
 * <ArticleBody blocks={blocks} />
 */
import { Image, Text, View } from 'react-native';

import { TipBox } from '@/features/content/components/TipBox';
import type { ContentBlock } from '@/screens/ContentDetail/hooks/useContentDetail';

export type ArticleBodyProps = {
  blocks: ContentBlock[];
};

const BODY_CLASS_NAME =
  'font-pretendard text-[16px] leading-[25.6px] tracking-[0.09px] text-text-01';

const renderBlock = (block: ContentBlock) => {
  switch (block.type) {
    case 'heading':
      return (
        <Text
          accessibilityRole="header"
          className="font-pretendard text-[17px] font-semibold leading-[23.8px] text-text-01"
        >
          {block.text}
        </Text>
      );
    case 'paragraph':
      return <Text className={BODY_CLASS_NAME}>{block.text}</Text>;
    case 'list':
      return (
        <View>
          {block.items.map((item) => (
            <View key={item} className="flex-row gap-8">
              <Text className={BODY_CLASS_NAME}>•</Text>
              <Text className={`flex-1 ${BODY_CLASS_NAME}`}>{item}</Text>
            </View>
          ))}
        </View>
      );
    case 'image':
      return (
        <View className="aspect-[16/9] w-full overflow-hidden rounded-8 bg-surface-graySubtle">
          <Image
            source={block.image}
            accessibilityLabel={block.description}
            resizeMode="cover"
            style={{ width: '100%', height: '100%' }}
          />
        </View>
      );
    case 'tip':
      return <TipBox title={block.title} content={block.content} />;
  }
};

export const ArticleBody = (props: ArticleBodyProps) => {
  const { blocks } = props;

  return (
    <View className="gap-16">
      {blocks.map((block, index) => (
        <View key={index}>{renderBlock(block)}</View>
      ))}
    </View>
  );
};
