import { TInteractionModalConfig } from '@eventsType/InteractionModals';
import { BusinessNamespace } from '@server/systems/business/business.types';
import { IBlipPoint } from '@shared/blip/blip.inter';
import { IInteractColshape } from '@shared/interactColshape/interactColshape.inter';
import { EParkingTag } from '@shared/parking/parking.enum';
import { IPed } from '@shared/ped/IPed';
import { EQuestTypes } from '@shared/quests/quests.enums';
import { KeyCode } from 'alt-shared';

export type TNpcServer = IPed &
  IInteractColshape & {
    businessType?: BusinessNamespace.BusinessTypeWithID;
    fractionId?: number;
    helpNotify?: TInteractionModalConfig;
    blip?: IBlipPoint;
    parkingTag?: EParkingTag;
  };

export interface INpcConfig extends IPed {
  key: KeyCode;
}

export interface IQuestNpc extends TNpcServer {
  questBranch: EQuestTypes;
}

// export interface IRentVehNpc extends TNpcServer {
//   parkingTag: EParkingTag
// }
