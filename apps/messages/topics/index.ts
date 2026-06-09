export const AuthTopics = {
  register: "auth.register",
  getPersonByEmail: "auth.getPersonByEmail",
  getAccountByEmail: "auth.getAccount",
  savePersonData: "auth.savePersonData",
  getPersonByAccountId: "auth.getPersonByAccountId",
  createAccount: "auth.createAccount",
} as const;

export const PromocodeTopics = {
  checkAvailablePromocode: "PromocodeTopics.checkAvailablePromocode",
} as const;
