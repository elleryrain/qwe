import * as altShared from 'alt-shared';

export interface IKeyBind {
  key: altShared.KeyCode | -1;
  type: 'keyUp' | 'keyDown';
  call: (player: IPlayer, key?: altShared.KeyCode) => void;
}

export interface IKeyBindClient {
  key: altShared.KeyCode | -1;
  type: 'keyUp' | 'keyDown';
  call: (key: altShared.KeyCode) => void;
}
