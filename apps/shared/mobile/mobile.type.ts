export type TMobileAutoCar = {
  emitId: string;
  brand: string;
  model: string;
  image: string;
  number: string;
  colorImage: string;
  maxSpeed: number;
  mileage: number;
  isCalled: boolean;
};

export type TMobileAutoCarPreview = Pick<TMobileAutoCar, 'brand' | 'model' | 'image' | 'emitId'>;

export type TMobileMessagePreview = {
  time: string;
  name?: string;
  lastMessage: string;
};
