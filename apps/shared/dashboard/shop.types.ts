export type TDonationShopSetItem = {
  id: number;
  name: string;
  price: number;
  description: string;
  cash: number;
};

export type TDonationShopSetItemClient = Omit<TDonationShopSetItem, 'cash'>;
