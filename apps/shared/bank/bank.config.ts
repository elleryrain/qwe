export const ECardTypes = {
  business: 'business',
  standart: 'standart',
};

export const CardInfo = {
  business: 'Для бизнеса',
  standart: 'Стандартный',
};

export const bankCardInfo = [
  ...Object.keys(ECardTypes).map((i) => ({
    aboutCardBank: CardInfo[i],
    emitId: i,
  })),
];

export const ETransferTypes = {
  income: 'income',
  outcome: 'outcome',
  transfer: 'transfer',
};

export const EWalletTypes = {
  person: 'person',
  business: 'business',
};

export const OperationsConfig = {
  transferTo: {
    description: 'Вы отправили деньги',
    title: 'Перевод',
    type: 'transferTo',
  },
  transferFrom: {
    description: 'Вам пришли деньги',
    title: 'Перевод',
    type: 'transferFrom',
  },
  pay: {
    description: 'Оплата товара',
    title: 'Оплата',
    type: 'outcome',
  },
  salary: {
    description: 'Вам начислили деньги',
    title: 'Поступление',
    type: 'income',
  },
};
