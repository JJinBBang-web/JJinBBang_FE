/**
 * useContentDetail - 콘텐츠 상세에 필요한 데이터(본문, 추천 글)
 *
 * @description 아직 API가 없어 어떤 id든 같은 임시 글을 돌려줍니다. API가 생기면 이 훅 안쪽만 useQuery로 바꾸면 됩니다.
 *
 * @example
 * const { title, blocks, recommendations } = useContentDetail(contentId);
 */
import type { ImageSourcePropType } from 'react-native';

import type { ContentCardProps } from '@/features/content/components/ContentCard';
import type { ContentCategory } from '@/shared/components/CategoryTag';

export type ContentBlock =
  | { type: 'heading' | 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; image: ImageSourcePropType; description: string }
  | { type: 'tip'; title: string; content: string };

type RecommendedContent = { id: string } & Pick<
  ContentCardProps,
  'category' | 'title' | 'date' | 'views' | 'likes' | 'image'
>;

type ContentDetail = {
  id: string;
  category: ContentCategory;
  title: string;
  date: string;
  author: string;
  views: number;
  likes: number;
  image: ImageSourcePropType;
  blocks: ContentBlock[];
  recommendations: RecommendedContent[];
};

/** 회색 1×1 PNG. 실제 사진 대신 자리만 보여줍니다. */
const MOCK_IMAGE = {
  uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mPcv3//fwAHAgMhVj0BtQAAAABJRU5ErkJggg==',
};

const MOCK_CONTENT: Omit<ContentDetail, 'id'> = {
  category: 'tip',
  title: '자취방 계약 전 필수 체크리스트',
  date: '2024.02.20',
  author: '에디터 찐빵',
  views: 1234,
  likes: 152,
  image: MOCK_IMAGE,
  blocks: [
    {
      type: 'paragraph',
      text: '첫 자취방 계약, 설레지만 놓치기 쉬운 것들이 많아요. 계약 전에 꼭 확인해야 할 다섯 가지를 정리했어요.',
    },
    { type: 'heading', text: '1. 수압 체크하기' },
    {
      type: 'paragraph',
      text: '샤워기와 세면대, 주방 수도를 모두 틀어보세요. 여러 곳을 동시에 틀었을 때 수압이 확 떨어지면 생활이 불편해져요.',
    },
    { type: 'image', image: MOCK_IMAGE, description: '책상과 침대가 있는 자취방' },
    { type: 'heading', text: '2. 채광 및 통풍 확인' },
    {
      type: 'list',
      items: [
        '오전·오후 시간대별로 방문해 보기',
        '모든 창문을 열어 환기 상태 확인하기',
        '곰팡이 냄새가 나지 않는지 체크하기',
        '벽지가 들뜨거나 얼룩진 곳 살피기',
      ],
    },
    { type: 'heading', text: '3. 전기 및 가스 시설 점검' },
    {
      type: 'list',
      items: [
        '콘센트 위치와 개수 확인하기',
        '전등 스위치 모두 켜보기',
        '보일러와 가스레인지 작동 확인하기',
      ],
    },
    { type: 'heading', text: '4. 방음 상태 체크' },
    {
      type: 'paragraph',
      text: '벽을 가볍게 두드려 보고, 복도나 옆방 소리가 얼마나 들리는지 확인하세요.',
    },
    { type: 'heading', text: '5. 계약서 꼼꼼히 읽기' },
    {
      type: 'list',
      items: [
        '보증금 반환 조건 확인하기',
        '관리비 포함 항목 체크하기',
        '수리 책임 범위와 특약 사항 읽어보기',
      ],
    },
    {
      type: 'tip',
      title: '💡 꿀팁',
      content:
        '계약 전 사진과 동영상을 최대한 많이 찍어두세요. 보증금 반환 분쟁이 생겼을 때 증거 자료가 돼요.',
    },
  ],
  recommendations: [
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
      id: 'content-1',
      category: 'tip',
      title: '자취생 필수\n이사 체크리스트',
      date: '2024.02.15',
      views: 1200,
      likes: 50,
      image: MOCK_IMAGE,
    },
  ],
};

export const useContentDetail = (id: string): ContentDetail => ({ id, ...MOCK_CONTENT });
