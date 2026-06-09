export class PromocodeError extends Error {
  message: string;
  constructor(message: string) {
    super(message);

    this.message = message;
  }
}

export class PromocodeNotFoundError extends PromocodeError {
  constructor() {
    super('Промокод не найден');

    this.message = 'Промокод не найден';
  }
}

export class PromocodeUsedError extends PromocodeError {
  constructor() {
    super('Промокод уже был использован');

    this.message = 'Промокод уже был использован';
  }
}

export class PromocodeUserUsedError extends PromocodeError {
  constructor() {
    super('Пользовать уже использовал свой промокод');

    this.message = 'Пользовать уже использовал свой промокод';
  }
}
