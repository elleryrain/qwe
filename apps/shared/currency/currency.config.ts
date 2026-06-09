import { TPaymentTypes } from '@shared/bank/bank.types';

export const fiatNotifyConfig = {
  ['add']: (player: IPlayer, amount: number, target?: TPaymentTypes) => {
    player.showMoneyNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Пополнение',
        description: 'Перевод выполнился успешно',
        countOfMoney: `${amount}`,
        isAddMoney: true,
        targetTitle: target,
      },
    ]);
  },
  ['remove']: (player: IPlayer, amount: number, target?: TPaymentTypes) => {
    player.showMoneyNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Списание',
        description: 'Перевод выполнился успешно',
        countOfMoney: `${amount}`,
        isAddMoney: false,
        targetTitle: target,
      },
    ]);
  },
  ['fail']: (player: IPlayer, amount?: number, target?: TPaymentTypes) => {
    player.showMoneyNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Ошибка',
        countOfMoney: null,
        description: 'Недостаточно средств',
        isAddMoney: false,
        targetTitle: target,
      },
    ]);
  },
};
export const donateNotifyConfig = {
  ['add']: (player: IPlayer, amount: number) => {
    player.showNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Пополнение',
        description: `${amount} VR Coins`,
        infoType: 'success',
      },
    ]);
  },
  ['remove']: (player: IPlayer, amount: number) => {
    player.showNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Списание',
        description: `${amount} VR Coins`,
        infoType: 'error',
      },
    ]);
  },
  ['fail']: (player: IPlayer) => {
    player.showNotify([
      {
        id: `${new Date().getTime()}`,
        timeout: 3000,
        title: 'Ошибка',
        description: `Недостаточно VR Coins`,
        infoType: 'error',
      },
    ]);
  },
};
