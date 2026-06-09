import { NpcDialogNamespace } from "./npcDialog.type";

export const DialogConfig: NpcDialogNamespace.NpcDialogConfig = {
  Default: {
    interlocutor: "Дефолтный собеседник",
    post: "Здесь может быть ваша фраза",
    employerMessage: "Делотный диалог",
    answers: [
      {
        emitId: NpcDialogNamespace.EDialogResults.accept,
        answer: "Протий дальше по дефолту",
      },
      {
        emitId: NpcDialogNamespace.EDialogResults.close,
        answer: "Закрыть",
        isExit: true,
      },
    ],
  },
};
