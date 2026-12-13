/**
 * useCountdown - 남은 시간을 초 단위로 세는 훅
 *
 * @description 끝나는 시각을 기준으로 계산하므로 앱이 잠시 멈췄다 돌아와도 남은 시간이 정확합니다.
 * 시간이 다 되면 0에서 멈춥니다. start를 다시 부르면 처음부터 셉니다.
 *
 * @example
 * const { remainingSeconds, start } = useCountdown(180);
 */
import { useEffect, useState } from 'react';

/** 화면의 초가 늦게 바뀌어 보이지 않도록 1초보다 자주 확인합니다. */
const CHECK_INTERVAL_MS = 250;

export const useCountdown = (seconds: number) => {
  const [endTime, setEndTime] = useState<number | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(seconds);

  useEffect(() => {
    if (endTime === null) return;

    const timer = setInterval(() => {
      const secondsLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
      setRemainingSeconds(secondsLeft);
      if (secondsLeft === 0) clearInterval(timer);
    }, CHECK_INTERVAL_MS);

    return () => clearInterval(timer);
  }, [endTime]);

  const start = () => {
    setRemainingSeconds(seconds);
    setEndTime(Date.now() + seconds * 1000);
  };

  return { remainingSeconds, start };
};
