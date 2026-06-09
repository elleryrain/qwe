export const autoSchooleTasksTypes = {
  '1': '1',
  '2': '2',
  '3': '3',
  '4': '4',
  '5': '5',
  '6': '6',
  '7': '7',
  '8': '8',
  '9': '9',
  '10': '10',
};

const autoSchooleTasks = [
  {
    title: autoSchooleTasksTypes[1],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[2],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[3],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[4],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[5],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[6],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[7],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[8],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[9],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
  {
    title: autoSchooleTasksTypes[10],
    isActive: false,
    isAnswered: false,
    isCorrect: false,
  },
];

export const autoSchooleTaskAnswers = {
  [autoSchooleTasksTypes[1]]: [
    {
      answer: 'А и Б.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Только Б.',
      correct: true,
      emitId: '1',
    },
    {
      answer: 'В указанных местах пересекать сплошную линию разметки запрещено.',
      correct: false,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[2]]: [
    {
      question: '',
      answer: 'Обязан.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Не обязан.',
      correct: true,
      emitId: '1',
    },
  ],
  [autoSchooleTasksTypes[3]]: [
    {
      answer: 'Обязаны.',
      correct: true,
      emitId: '0',
    },
    {
      answer: 'Не обязаны.',
      correct: false,
      emitId: '1',
    },
  ],
  [autoSchooleTasksTypes[4]]: [
    {
      answer: 'Только по траектории А.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Только по траектории В.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'По любой траектории из указанных.',
      correct: true,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[5]]: [
    {
      answer: 'Рекомендует двигаться со скоростью 40 км/ч.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Требует двигаться со скоростью не менее 40 км/ч.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'Запрещает движение со скоростью более 40 км/ч.',
      correct: true,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[6]]: [
    {
      answer: 'Уступить дорогу.',
      correct: true,
      emitId: '0',
    },
    {
      answer: 'Проехать первым.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'По взаимной договоренности с водителем этого автомобиля.',
      correct: false,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[7]]: [
    {
      answer: 'Можно.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Можно, если при этом не будут созданы помехи другим участникам движения.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'Нельзя.',
      correct: true,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[8]]: [
    {
      answer: 'На левом.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'На среднем.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'На правом.',
      correct: true,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[9]]: [
    {
      answer: 'Проехать первым.',
      correct: true,
      emitId: '0',
    },
    {
      answer: 'Использовать обочину для встречного разъезда.',
      correct: false,
      emitId: '1',
    },
    {
      answer: 'Уступить дорогу грузовому автомобилю.',
      correct: false,
      emitId: '2',
    },
  ],
  [autoSchooleTasksTypes[10]]: [
    {
      answer: 'Перед светофором.',
      correct: false,
      emitId: '0',
    },
    {
      answer: 'Перед стоп-линией.',
      correct: true,
      emitId: '1',
    },
    {
      answer: 'В любом из перечисленных.',
      correct: false,
      emitId: '2',
    },
  ],
};

export const autoSchooleTaskQuestions = {
  [autoSchooleTasksTypes[1]]: 'В каком из указанных мест Вам разрешено пересечь сплошную линию разметки и остановиться?',
  [autoSchooleTasksTypes[2]]: 'Обязан ли водитель автомобиля, который движется по левой полосе, уступить дорогу в данной ситуации?',
  [autoSchooleTasksTypes[3]]: 'Обязаны ли Вы уступить дорогу автобусу?',
  [autoSchooleTasksTypes[4]]: 'Вам можно продолжить движение при повороте налево:',
  [autoSchooleTasksTypes[5]]: 'Этот дорожный знак:',
  [autoSchooleTasksTypes[6]]: 'Как Вам следует действовать, выезжая с места стоянки одновременно с другим автомобилем?',
  [autoSchooleTasksTypes[7]]: 'Можно ли Вам на перекрестке выполнить разворот, двигаясь задним ходом?',
  [autoSchooleTasksTypes[8]]: 'На каком рисунке показано правильное положение рук на рулевом колесе?',
  [autoSchooleTasksTypes[9]]: 'Как Вам следует поступить в данной ситуации?',
  [autoSchooleTasksTypes[10]]: 'В каком месте Вы должны остановиться?',
};

export const autoSchooleTaskImages = {
  [autoSchooleTasksTypes[1]]: '1.png',
  [autoSchooleTasksTypes[2]]: '2.png',
  [autoSchooleTasksTypes[3]]: '3.png',
  [autoSchooleTasksTypes[4]]: '4.png',
  [autoSchooleTasksTypes[5]]: '5.png',
  [autoSchooleTasksTypes[6]]: '6.png',
  [autoSchooleTasksTypes[7]]: '7.png',
  [autoSchooleTasksTypes[8]]: '8.png',
  [autoSchooleTasksTypes[9]]: '9.png',
  [autoSchooleTasksTypes[10]]: '10.png',
};

const autoSchooleCurrentTask = {
  answers: autoSchooleTaskAnswers[autoSchooleTasksTypes[1]],
  question: autoSchooleTaskQuestions[autoSchooleTasksTypes[1]],
  emitId: autoSchooleTasksTypes[1],
  image: autoSchooleTaskImages[autoSchooleTasksTypes[1]],
};

export const autoShcooleConfig = {
  time: 1000 * 60 * 10,
  answer: null,
  result: {
    isPassed: false,
    reason: '',
  },
  currentTask: autoSchooleCurrentTask,
  tasks: autoSchooleTasks,
};
