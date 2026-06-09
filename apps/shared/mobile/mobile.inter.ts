export interface fillSimcardDTO {
  billNum: number;
  amount: number;
}

export interface CreateNewContactDTO {
  name: string;
  number: string;
  image: string;
}

export interface ChangeContactDTO {
  contactId: number;
  name?: string;
  blocked?: boolean;
}

export interface CachePlayerContacts {
  list: any[];
  updated: Date;
}

export interface CachePlayerCalls {
  list: {
    page: number;
    calls: any[];
  }[];
  updated: Date;
}
