import { EAdminCameraState } from './admin.types';

export const adminStateMove: Record<EAdminCameraState, EAdminCameraState[]> = {
  noclip: [EAdminCameraState.freeze, EAdminCameraState.spec],
  spec: [EAdminCameraState.freeze, EAdminCameraState.noclip],
  freeze: [EAdminCameraState.noclip, EAdminCameraState.spec],
};

export const adminChangeStateResult = {
  changed: 'changed',
  error: 'error',
  sameState: 'sameState',
  declined: 'declined',
};

// TODO: вынести это в какую нибудь общую либу утилит или что то вроде того
export function formatHours(seconds: number): string {
  const hours = Math.round((seconds / 3600) * 10) / 10;

  const hourInt = Math.floor(hours);
  const hourFrac = hours % 1;

  const cases = [2, 0, 1, 1, 1, 2];
  const titles = ['час', 'часа', 'часов'];

  const hourForm = titles[hourInt % 100 > 4 && hourInt % 100 < 20 ? 2 : cases[Math.min(hourInt % 10, 5)]];

  return hourFrac > 0 ? `${hours} ${hourForm}` : `${hourInt} ${hourForm}`;
}
