/**
 * useAmountInput - 금액 직접 입력 시트의 열림과 입력 글자를 들고 있는 훅
 *
 * @description open(대상, 지금 금액)으로 열면 입력 칸이 지금 금액으로 채워집니다.
 * 숫자가 아닌 글자와 앞자리 0은 지우고, 최대 MAX_AMOUNT_DIGITS 자리까지만 받습니다.
 * 닫는 동안에도 제목이 남아 있도록, 닫을 때 target은 지우지 않습니다.
 *
 * @example
 * const input = useAmountInput<'deposit' | 'rent'>();
 * input.open('deposit', 300);
 * const amount = input.amount; // 넣은 금액(만원). 비어 있으면 undefined
 */
import { useState } from 'react';

import { MAX_AMOUNT_DIGITS } from '@/screens/ReviewWrite/types/price';

const normalizeDigits = (text: string) =>
  text.replace(/[^0-9]/g, '').replace(/^0+(?=\d)/, '').slice(0, MAX_AMOUNT_DIGITS);

export const useAmountInput = <Target extends string>() => {
  const [target, setTarget] = useState<Target>();
  const [isOpen, setIsOpen] = useState(false);
  const [text, setText] = useState('');

  const open = (nextTarget: Target, currentAmount: number) => {
    setTarget(nextTarget);
    setText(normalizeDigits(String(currentAmount)));
    setIsOpen(true);
  };

  const close = () => setIsOpen(false);

  const changeText = (nextText: string) => setText(normalizeDigits(nextText));

  return {
    target,
    isOpen,
    text,
    amount: text === '' ? undefined : Number(text),
    open,
    close,
    changeText,
  };
};
