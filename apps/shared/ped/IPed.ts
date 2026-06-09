export interface IPed {
  type: number;
  model?: string;
  position: {
    x: number;
    y: number;
    z: number;
  };
  heading: number;
  ped?: number;
  nametag?: string;
  radius?: number;
}

export interface IPedCreateData {
  pedConfig: IPed;
}
