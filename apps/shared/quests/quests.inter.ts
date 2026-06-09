import { questImga, questTypes } from './quests.config';

export interface QuestItem {
  title: string;
  isDone: boolean;
  isAvailable: boolean;
  emitId: string;
  type: keyof typeof questTypes;
  description: string;
  rewards: {
    money: number;
    donate: number;
  };
}

export interface QuestConfig {
  currentQuest: {
    type: keyof typeof questTypes;
    emitId: string;
    title: string;
    description: string;
    rewards: {
      image: (typeof questImga)[keyof typeof questImga];
      value: string;
    }[];
  };
  questAction: any;
  questsConfig: {
    keys: (keyof typeof questTypes)[];
    titles: { [K in keyof typeof questTypes]: string };
    questsItems: {
      [K in keyof typeof questTypes]: QuestItem[];
    };
    notDoneCounts: {
      [K in keyof typeof questTypes]: number;
    };
  };
  newCurrentQuestId: any;
}
