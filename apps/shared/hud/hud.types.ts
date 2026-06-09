import { EItemType } from '@shared/inventory/inventory.const';

export type TPaymentType = 'cash' | 'card';

export type TPaymentData = {
  emitId: keyof typeof EItemType;
  type: TPaymentType;
};
