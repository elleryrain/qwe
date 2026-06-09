export enum ContactColors {
  ORANGE = '#FE9A01',
  GREEN = '#1EBC9F',
  PURPLE = '#9F88FC',
  PINK = '#E2A69E',
  NO_COLOR = '#9F9F9F',
}

export type TContact = {
  name?: string;
  image?: string;
  color?: ContactColors;
  time?: string;
  emitId: string;
  number: string;
};

export type TMessageContact = Omit<TContact, 'time'>;

export interface IDialogPreview {
  id: number;
  person_simcard_id: number;
  interlocutor_simcard_id: number;
  interlocutor_phone: string;
  interlocutor_person_id: number;
  contact_avatar: string | number | null;
  contact_name: string | null;
  contact_blocked: boolean;
  message: string | null;
  created_at: string;
  updated_at: string;
}

export interface IDialogInterlocutor {
  name: string;
  image?: string;
  color?: ContactColors;
  emitId: string;
  number: string;
  isBlocked?: boolean;
}
