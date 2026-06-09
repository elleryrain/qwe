import { EQuestLines, ESubQuest } from './hudQuestLine.enum';
import { THudSubQuest } from './hudQuestLine.types';

export const questConfigTitles: Record<EQuestLines, string> = {
  [EQuestLines.courier_job]: 'Работа курьером',
  [EQuestLines.garbage_job]: 'Работа мусорщиком',
};

export const subQustLineConfig: Record<EQuestLines, THudSubQuest[]> = {
  [EQuestLines.garbage_job]: [
    {
      completed: false,
      id: ESubQuest.garbage_job_process,
      title: `Объехать мусорок`,
    },
    {
      completed: false,
      id: ESubQuest.garbage_job_dropOff,
      title: `Вернуться на свалку`,
    },
  ],
  [EQuestLines.courier_job]: [
    {
      completed: false,
      id: ESubQuest.courier_job_select_list,
      title: 'Взять маршрутный лист',
    },
    {
      completed: false,
      id: ESubQuest.courier_job_process,
      title: 'Доставить посылки',
    },
  ],
};
