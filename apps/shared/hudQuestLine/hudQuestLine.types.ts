import { EQuestLines, ESubQuest } from './hudQuestLine.enum';

export type THudSubQuest = {
  id: ESubQuest;
  title: string;
  completed: boolean;
};

export type THudQuestLine = {
  completed: boolean;
  id: EQuestLines;
  title: string;
  subQuests: THudSubQuest[];
};

export type TQuestLineSubs = {
  [EQuestLines.courier_job]: ESubQuest.courier_job_process | ESubQuest.courier_job_select_list;
  [EQuestLines.garbage_job]: ESubQuest.garbage_job_dropOff | ESubQuest.garbage_job_process;
};
