export type TMoneyMoves = 'withdraw' | 'fill';

export type TPaymentTypes = 'bank' | 'cash' | 'donate';

export type TBankAction = {
  cashActionType: TMoneyMoves;
  amount: number;
};

export type TPlayerFine = {
  emitId: number;
  violation: string;
  amount: number;
  discount?: number;
};

export type TCreateFine = Pick<TPlayerFine, 'amount' | 'violation'>;

export type TBankOperation = {
  title: string;
  description: string;
  amount: number;
  type: string;
};

export type TPaymentData = {
  amount: number;
  type: TPaymentTypes | 'cash_or_bank' | 'bank_or_cash';
};
