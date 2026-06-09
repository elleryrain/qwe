import alt from 'alt-client';

export interface IMarker {
  position: alt.Vector3;
  scale: alt.Vector3;
  color: alt.RGBA;
  markerType: number;
  rotation: alt.Vector3;
  direction?: alt.Vector3;
  bobUpDown?: boolean;
  faceCam?: boolean;
  rotate?: boolean;
  textureDict?: string;
  textureName?: string;
  drawOnEnter?: boolean;
  streamed?: boolean;
  distance?: number;
  dimenstion?: number;
}
