/**
 * PaginationDot - 점 페이지 표시 (Figma: 03 Component/pagination/dot)
 *
 * @description 현재 페이지를 점으로 보여 줍니다. 점은 가운데 정렬하고 최대 5개까지만 그립니다.
 * 페이지가 5개를 넘으면 현재 위치 주변만 보여 주고, 더 이어지는 쪽 끝 점을 작게(size=small) 그립니다.
 * - total: 전체 페이지 수
 * - current: 현재 페이지 (1부터)
 *
 * @example
 * <PaginationDot total={4} current={2} />
 */
import { View } from 'react-native';

export type PaginationDotProps = {
  total: number;
  current: number;
};

const MAX_DOTS = 5;

export const PaginationDot = (props: PaginationDotProps) => {
  const { total, current } = props;

  const dotCount = Math.min(total, MAX_DOTS);
  const lastStart = total - dotCount + 1;
  const start = Math.min(Math.max(current - Math.floor(MAX_DOTS / 2), 1), lastStart);
  const pages = Array.from({ length: dotCount }, (_, index) => start + index);

  const getDotClassName = (page: number) => {
    if (page === current) return 'h-[8px] w-[8px] bg-surface-primary';
    const isMoreBefore = page === pages[0] && page > 1;
    const isMoreAfter = page === pages[pages.length - 1] && page < total;
    const size = isMoreBefore || isMoreAfter ? 'h-[6px] w-[6px]' : 'h-[8px] w-[8px]';
    return `${size} bg-surface-disabled`;
  };

  return (
    <View
      accessible
      accessibilityLabel={`${total}페이지 중 ${current}페이지`}
      className="flex-row items-center justify-center gap-8"
    >
      {pages.map((page) => (
        <View key={page} className={`rounded-full ${getDotClassName(page)}`} />
      ))}
    </View>
  );
};
