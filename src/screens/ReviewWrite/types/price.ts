/**
 * 금액 단계(화면정의서 WRT-02 3/6)에서 쓰는 값과 표시 규칙
 *
 * @description 금액은 모두 만원 단위 정수로 다룹니다. (예: 보증금 1억 2,000만 원 → 12000)
 * 월세와 전세는 고른 값을 따로 들고 있어서, 둘 사이를 오가도 앞서 고른 금액이 남습니다.
 */

export type RentType = 'monthly' | 'jeonse';

export const RENT_TYPE_ITEMS = [
  { value: 'monthly', label: '월세' },
  { value: 'jeonse', label: '전세' },
] as const;

export type MonthlyPrice = { deposit: number; rent: number; maintenanceFee: number };
export type JeonsePrice = { deposit: number };
export type PriceByRentType = { monthly: MonthlyPrice; jeonse: JeonsePrice };

/** 다이얼을 처음 놓는 자리. 같은 동네·같은 방 유형 평균이고, 없으면 지역 평균입니다. */
export type PriceAverage = {
  /** 「가좌동 평균」처럼 출처로 붙이는 지역 이름 */
  areaName: string;
  prices: PriceByRentType;
};

/** 직접 입력할 수 있는 최대 자릿수 (99,999만 원) */
export const MAX_AMOUNT_DIGITS = 5;

const EOK = 10000;

/**
 * 만원 단위 금액을 읽기 쉬운 글자로 바꿉니다.
 * @example formatManwon(300) // '300만'
 * @example formatManwon(12050) // '1억 2,050만'
 * @example formatManwon(10000) // '1억'
 */
export const formatManwon = (amount: number) => {
  const eok = Math.floor(amount / EOK);
  const rest = amount % EOK;
  const restText = rest > 0 ? `${rest.toLocaleString('ko-KR')}만` : '';
  if (eok === 0) return restText || '0만';
  return [`${eok}억`, restText].filter(Boolean).join(' ');
};
