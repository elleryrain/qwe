export interface IAnimation {
  nameDict: string;
  name: string;
  blendInSpeed: number;
  blendOutSpeed: number;
  mutable: boolean;
  duration: number;
  flag: number;
  playbackRate: number;
  playAnimation: () => void;
  isPlayingAnim: () => boolean;
}

export type IAnimationConfig = Omit<IAnimation, 'playAnimation' | 'isPlayingAnim'>;
