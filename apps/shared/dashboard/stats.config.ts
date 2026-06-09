import { ECommonInfoTypes } from './settings.const';

export const statsConfig = {
  licences: [
    {
      id: '1',
      image: 'car.svg',
      hasLicense: true,
    },
    {
      id: '2',
      image: 'motocycle.svg',
      hasLicense: false,
    },
  ],
  workSkils: [
    {
      id: '1',
      name: 'test1',
      rating: 1,
      maxRating: 10,
    },
    {
      id: '2',
      name: 'test2',
      rating: 10,
      maxRating: 100,
    },
  ],
  cars: [
    {
      id: '1',
      name: 'test1',
      description: '123123',
      image: '123',
    },
  ],
  commonInfo: [
    {
      id: '1',
      image: '123',
      statusText: '321',
      description: 'Военный билет',
      type: ECommonInfoTypes.army_ticket,
    },
    {
      id: '2',
      image: '123',
      statusText: '321',
      description: 'Законопослушность',
      type: ECommonInfoTypes.law_rating,
    },
    {
      id: '3',
      image: '123',
      statusText: '321',
      description: 'Судимость',
      type: ECommonInfoTypes.criminal_records,
    },
    {
      id: '4',
      image: '123',
      statusText: '321',
      description: 'Наркозависимость',
      type: ECommonInfoTypes.drug_status,
    },
    {
      id: '5',
      image: '123',
      statusText: '321',
      description: 'Проживание',
      type: ECommonInfoTypes.living_adress,
    },
    {
      id: '6',
      image: '123',
      statusText: '321',
      description: 'Бизнес',
      type: ECommonInfoTypes.business,
    },
    {
      id: '7',
      image: '123',
      statusText: '321',
      description: 'Компания',
      type: ECommonInfoTypes.company,
    },
    {
      id: '8',
      image: '123',
      statusText: '321',
      description: 'Работа',
      type: ECommonInfoTypes.work,
    },
    {
      id: '9',
      image: '123',
      statusText: '321',
      description: 'Фракция',
      type: ECommonInfoTypes.fraction,
    },
    {
      id: '10',
      image: '123',
      statusText: '321',
      description: 'Должность',
      type: ECommonInfoTypes.army_position,
    },
    {
      id: '11',
      image: '123',
      statusText: '321',
      description: 'Выговоры',
      type: ECommonInfoTypes.violation,
    },
    {
      id: '12',
      image: '123',
      statusText: '321',
      description: 'VIP статус',
      type: ECommonInfoTypes.vip,
    },
    {
      id: '13',
      image: '123',
      statusText: '321',
      description: 'Premium VIP status',
      type: ECommonInfoTypes.premium_vip,
    },
  ],
};
