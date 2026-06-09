import { ECarsCategory } from './documents.const';

export type TDocumentsConfig = {
  name?: string;
  surname?: string;
  age?: number;
  image?: string;
  rank?: string;
  personalNumber?: string;
  placeOfIssue?: string;
  sex?: 'МУЖ.' | 'ЖЕН.';
  dateOfIssue?: string;
  familyStatus?: string;
  passportNumber?: number;
  carsCategories?: keyof (typeof ECarsCategory)[] | [];
  imagePattern?: boolean;
};
