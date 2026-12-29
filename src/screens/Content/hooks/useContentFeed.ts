/**
 * useContentFeed - 콘텐츠 탭에 필요한 데이터(상단 배너, 카테고리별 콘텐츠 목록)
 *
 * @description 아직 API가 없어 임시 데이터를 돌려줍니다. API가 생기면 이 훅 안쪽만 useQuery로 바꾸면 됩니다.
 * - category: 'all'이면 전체, 아니면 그 카테고리의 콘텐츠만 돌려줍니다.
 *
 * @example
 * const { banner, bannerCount, contents } = useContentFeed('tip');
 */
import type { ContentCardProps } from '@/features/content/components/ContentCard';
import type { ContentThumbnailProps } from '@/features/content/components/ContentThumbnail';
import type { ContentCategory } from '@/shared/components/CategoryTag';

export type ContentFilter = 'all' | ContentCategory;

export type Content = { id: string } & Pick<
  ContentCardProps,
  'category' | 'title' | 'date' | 'views' | 'likes' | 'image'
>;

type ContentBanner = { id: string } & Pick<ContentThumbnailProps, 'category' | 'title' | 'image'>;

type ContentFeed = {
  /** 지금 보이는 배너. 배너를 넘기는 방식(자동·스와이프)이 정해지면 목록으로 바꿉니다. */
  banner: ContentBanner;
  bannerCount: number;
  contents: Content[];
};

/** 회색 1×1 PNG. 실제 사진 대신 자리만 보여줍니다. */
const MOCK_IMAGE = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mPcv3//fwAHAgMhVj0BtQAAAABJRU5ErkJggg==',
};

const MOCK_BANNER: ContentBanner = {
  id: 'content-banner-1',
  category: 'tip',
  title: '기숙사 생활 꿀팁 Top 5\n입사 전에 꼭 챙겨야 할 것들',
  image: MOCK_IMAGE,
};

const MOCK_CONTENTS: Content[] = [
  {
    id: 'content-1',
    category: 'tip',
    title: '자취생 필수\n이사 체크리스트',
    date: '2024.02.15',
    views: 1200,
    likes: 50,
    image: MOCK_IMAGE,
  },
  {
    id: 'content-2',
    category: 'tip',
    title: '혼자 해먹는\n간편 요리 레시피',
    date: '2024.02.14',
    views: 986,
    likes: 32,
    image: MOCK_IMAGE,
  },
  {
    id: 'content-3',
    category: 'realEstate',
    title: '전월세 계약 때\n꼭 볼 서류',
    date: '2024.02.12',
    views: 2400,
    likes: 128,
    image: MOCK_IMAGE,
  },
  {
    id: 'content-4',
    category: 'tip',
    title: '원룸 청소\n10분 만에 끝내기',
    date: '2024.02.10',
    views: 754,
    likes: 21,
    image: MOCK_IMAGE,
  },
  {
    id: 'content-5',
    category: 'life',
    title: '대학생\n생활비 절약 꿀팁',
    date: '2024.02.08',
    views: 1800,
    likes: 77,
    image: MOCK_IMAGE,
  },
  {
    id: 'content-6',
    category: 'campus',
    title: '신입생을 위한\n캠퍼스 가이드',
    date: '2024.02.05',
    views: 3100,
    likes: 210,
    image: MOCK_IMAGE,
  },
];

export const useContentFeed = (category: ContentFilter): ContentFeed => ({
  banner: MOCK_BANNER,
  bannerCount: 5,
  contents:
    category === 'all'
      ? MOCK_CONTENTS
      : MOCK_CONTENTS.filter((content) => content.category === category),
});
