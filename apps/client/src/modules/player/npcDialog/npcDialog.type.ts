import { DialogsTypes } from "@shared/npcDialog/npcDialog.const";

export namespace NpcDialogNamespace {
  export type NpcDialogConfig = {
    [K in keyof typeof DialogsTypes]: NpcDialogData;
  };

  export enum EDialogResults {
    close = "close",
    accept = "accepts",
    redirect = "redirect",
    return = "return",
    callback = "callback",
  }

  export interface NpcDialogData {
    interlocutor: string;
    post: string;
    employerMessage: string | ((...args: string[]) => string);
    answers: {
      emitId: NpcDialogNamespace.EDialogResults | number;
      answer: string;
      redirect?: (typeof DialogsTypes)[keyof typeof DialogsTypes];
      return?: (typeof DialogsTypes)[keyof typeof DialogsTypes];
      isExit?: boolean;
      callback?: () => void;
    }[];
  }
}
