export const EImgsPos = {
  Right: 0,
  Left: 1,
  Up: 2,
};

export type TDrawSprite = {
  dict: string;
  img: string;
  text: string;
  fontSize: number;
  fontType: number;
  imgPosition: keyof typeof EImgsPos;
};
