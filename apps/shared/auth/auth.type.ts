export type TChangeEmailDTO = {
  activationCode: string;
  newEmail: string;
};

export type TChangePasswordDTO = {
  activationCode: string;
  password: string;
  confirmPassword: string;
};

export enum ELoginErrors {
  NO_EMAIL = 'Почта не найдена',
  NO_ACCOUNT = 'Аккаунт не найден',
  WRONG_PASS = 'Неверный пароль',
}
