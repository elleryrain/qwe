export enum ContactColors {
  ORANGE = '#FE9A01',
  GREEN = '#1EBC9F',
  PURPLE = '#9F88FC',
  PINK = '#E2A69E',
  NO_COLOR = '#9F9F9F',
}
export interface IContact {
  id: number;
  name: string;
  blocked: boolean;
  avatar: number;
  contact_simcard: {
    phone: string;
  };
  contact_simcard_id: number;
  person_simcard: {
    phone: string;
  };
  person_simcard_id: number;
}

export interface IContactForCall {
  number: string;
  avatar: number;
  name: string;
}

export interface IContactForGetCallLog {
  name?: string;
  image?: string;
  color?: ContactColors;
  time?: number;
  emitId: string;
  number: string;
  isBlocked?: boolean;
}
