export interface ILabel {
  scale: number;
  font: number;
  position: {
    x: number;
    y: number;
    z: number;
  };
  color: {
    r: number;
    g: number;
    b: number;
    a: number;
  };
  text: string;
  distance: number;
}
