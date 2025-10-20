import type { PayloadAction } from '@reduxjs/toolkit';
import { createSlice } from '@reduxjs/toolkit';
import type {
    IDeathInfo,
    TAdminMessages,
    TAnswers,
    TChatLabel,
    TCommand,
    TFontConfig,
    TInteractionDotConfig,
    TLabel,
    TLabelsConfig,
    TLocale,
    TMapConfig,
    TMessage,
    TQuestModalConfig,
    TSizeConfig,
    TSizes,
    TTableValues,
} from '../../../shared/types/HUD';
import { MicroFlag } from '../../../shared/types/HUD';
import type {
    TInteractionModalConfig,
    TStatusModalConfig,
} from '../../../shared/types/InteractionModals';
import type { ActionsToMap, SelectorsToMap } from '../../../shared/utils/cef/cef';
import type { DocumentsRoute } from '../../../shared/utils/configs/documents';
import { FamilyNames, HUDConfig, StyleNames, WeightNames } from '../../../shared/utils/configs/hud';
import type { OrganizationsRoute } from '../../../shared/utils/configs/organizations';
import { getSelectors } from '../../../shared/utils/functions/utils';

type TLocationInfo = {
    greenZoneFlag: boolean;
    commandList: TCommand[];
    microFlag: MicroFlag;
    microBtn: string;
    mapConfig: TMapConfig;
    currentLocation: string;
    submitOfferNotify: { value: boolean; id: string } | null;
    hideInfoNotify: boolean | null;
};

const initialLocation: TLocationInfo = {
    greenZoneFlag: false,
    commandList: [],
    microFlag: MicroFlag.DISABLED,
    microBtn: 'N',
    submitOfferNotify: null,
    mapConfig: {
        width: 300,
        height: 200,
        left: 30,
        top: 800,
    },
    currentLocation: '',
    hideInfoNotify: null,
};

export type TChat = {
    messages: TMessage[];
    newMessage: TMessage | null;
    newMessageSubmit: string;
    currentMessage: string;
    chatLabel: {
        text: string;
        color: string;
    } | null;
    commandIndex: number | null;
    locale: TLocale;
    typeLabelClick: string | null;
    userLabel: TLabel;
    fontConfig: TFontConfig | null;
    newChatConfig: [TFontConfig, TSizeConfig, TLabelsConfig] | null;
    sizes: TSizes | null;
    sizeConfig: TSizeConfig | null;
    copySizeConfig: TSizeConfig | null;
    labelsConfig: TLabelsConfig | null;
    otherLabels: TChatLabel[];
    checkedOtherLabel: {
        checked: boolean;
        emitId: string;
    } | null;
    handleChat: boolean;
    openChat: boolean;
    setCommand: string | null;
    saveCommand: string | null;
    commandHints: string[];
    commandSearch: string | null;
    actionFromChat: { name: string; value: string | number } | null;
};

const initialChat: TChat = {
    newMessageSubmit: '',
    chatLabel: null,
    messages: [],
    sizes: {
        gap: [6, 8, 10, 12, 14],
        font: [8, 10, 12, 14, 16, 18, 20, 24, 28],
        lineHeight: [8, 10, 12, 14, 16, 18, 20, 24, 28],
    },
    fontConfig: {
        fontFamily: FamilyNames.PF_DINDISPLAY_PRO,
        fontStyle: StyleNames.NORMAL,
        fontWeight: HUDConfig.fontWeights['Medium'],
    },
    sizeConfig: { gap: 10, fontSize: 16, lineHeight: 16 },
    labelsConfig: { stroke: true, time: true, opacity: false, boxed: false },
    otherLabels: [],
    copySizeConfig: null,
    newMessage: null,
    currentMessage: '',
    commandIndex: null,
    typeLabelClick: null,
    checkedOtherLabel: null,
    newChatConfig: null,
    userLabel: {},
    commandHints: [],
    locale: '',
    handleChat: false,
    openChat: false,
    saveCommand: null,
    setCommand: null,
    commandSearch: null,
    actionFromChat: null,
};

type TDeath = {
    openDeathScreen: boolean;
    isAmbulanceNotArrived: boolean | null;
    deathInfo: IDeathInfo | null;
    deathTimeout: number;
    isReanimationSubmitted: boolean | null;
};

const initialDeath: TDeath = {
    openDeathScreen: false,
    isAmbulanceNotArrived: null,
    deathInfo: null,
    deathTimeout: 0,
    isReanimationSubmitted: null,
};

export type TDialog = {
    openDialogWindow: boolean;
    interlocutor: string;
    post: string;
    employerMessage: string;
    answers: TAnswers[];
    selectedAnswer: number | null;
};

const initialDialog: TDialog = {
    interlocutor: '',
    post: '',
    employerMessage: '',
    openDialogWindow: false,
    selectedAnswer: null,
    answers: [],
};

export type TAdminHud = {
    openMurderLogs: boolean;
    teleportToThePlayer: string | null;
    adminMessages: TAdminMessages[];
    playerSearchQuery: string | null;
    toggleDateSort: boolean | null;
    tableColumns: { value: string; label: string; sortable?: boolean }[];
    tableValues: TTableValues[];
};

const initialAdmin: TAdminHud = {
    openMurderLogs: false,
    teleportToThePlayer: null,
    adminMessages: [],
    playerSearchQuery: null,
    toggleDateSort: null,
    tableColumns: [],
    tableValues: [],
};

export type TState = {
    switchCrosshair: boolean;
    switchSpeedometer: boolean;
    switchMobile: boolean;
    switchOrganization: boolean;
    switchInteractDot: boolean;
    interactDotConfig: TInteractionDotConfig;
    currentOrganization: OrganizationsRoute | null;
    switchDocument: boolean;
    currentDocument: DocumentsRoute | null;
    interactionModal: TInteractionModalConfig | null;
    statusModal: TStatusModalConfig | null;
    quests: TQuestModalConfig[];
    isOpenedRadialMenu: boolean;
} & TChat &
    TLocationInfo &
    TDeath &
    TDialog &
    TAdminHud;

const initialState: TState = {
    ...initialLocation,
    ...initialChat,
    ...initialDeath,
    ...initialDialog,
    ...initialAdmin,
    switchSpeedometer: false,
    switchMobile: false,
    switchOrganization: false,
    switchInteractDot: false,
    interactDotConfig: {
        size: 15,
        circleColor: '#ffa800',
        ringColor: '#ffa800',
        contourColor: '#241E0F',
    },
    isOpenedRadialMenu: false,
    currentOrganization: null,
    switchDocument: false,
    currentDocument: null,
    interactionModal: null,
    statusModal: null,
    quests: [],
    switchCrosshair: false,
};

const localReducers = {
    addMessages: (state: TState, action: PayloadAction<TMessage>) => {
        state.messages = [...state.messages, action.payload].slice(0, 40);
    },

    currentMessage: (state: TState, action: PayloadAction<string>) => {
        state.currentMessage = action.payload;
    },

    changeCommand: (state: TState, action: PayloadAction<number | null>) => {
        state.commandIndex = action.payload;
    },

    changeFamily: (state: TState, action: PayloadAction<FamilyNames>) => {
        state.fontConfig = {
            fontFamily: action.payload,
            fontWeight: HUDConfig.fontWeights[WeightNames.REGULAR],
            fontStyle: StyleNames.NORMAL,
        };
    },
    changeStyle: (state: TState, action: PayloadAction<StyleNames>) => {
        state.fontConfig = state.fontConfig && {
            ...state.fontConfig,
            fontStyle: action.payload,
        };
    },
    changeWeight: (state: TState, action: PayloadAction<number>) => {
        state.fontConfig = state.fontConfig && {
            ...state.fontConfig,
            fontWeight: action.payload,
        };
    },

    resetStyles: (state: TState) =>
        ({
            ...state,
            copySizeConfig: {
                fontSize: 16,
                gap: 10,
                lineHeight: 16,
            },
            sizeConfig: {
                fontSize: 16,
                gap: 10,
                lineHeight: 16,
            },
            fontConfig: {
                fontFamily: FamilyNames.PF_DINDISPLAY_PRO,
                fontStyle: HUDConfig.fonts[FamilyNames.PF_DINDISPLAY_PRO].styles.find(
                    (style) => style === StyleNames.NORMAL,
                ),
                fontWeight: HUDConfig.fontWeights['Regular'],
            },
            labelsConfig: {
                stroke: true,
                time: true,
                opacity: false,
                boxed: false,
            },
        }) as TState,

    copySizeConfig: (state: TState) => {
        state.copySizeConfig = state.sizeConfig;
    },

    changeFontSize: (state: TState, action: PayloadAction<number>) => {
        state.copySizeConfig = state.copySizeConfig && {
            ...state.copySizeConfig,
            fontSize: action.payload,
        };
    },

    changeGapSize: (state: TState, action: PayloadAction<number>) => {
        state.copySizeConfig = state.copySizeConfig && {
            ...state.copySizeConfig,
            gap: action.payload,
        };
    },

    changeLineHeightSize: (state: TState, action: PayloadAction<number>) => {
        state.copySizeConfig = state.copySizeConfig && {
            ...state.copySizeConfig,
            lineHeight: action.payload,
        };
    },

    changeStroke: (state: TState) => {
        state.labelsConfig = state.labelsConfig && {
            ...state.labelsConfig,
            stroke: !state.labelsConfig.stroke,
        };
    },

    changeTime: (state: TState) => {
        state.labelsConfig = state.labelsConfig && {
            ...state.labelsConfig,
            time: !state.labelsConfig.time,
        };
    },

    changeOpacity: (state: TState) => {
        state.labelsConfig = state.labelsConfig && {
            ...state.labelsConfig,
            opacity: !state.labelsConfig.opacity,
        };
    },

    changeBox: (state: TState) => {
        state.labelsConfig = state.labelsConfig && {
            ...state.labelsConfig,
            boxed: !state.labelsConfig.boxed,
        };
    },
};

const cefReducers = {
    /**
     * Отправка телефона для звонка
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */

    sendActionFromChat: (state: TState, action: PayloadAction<TState['actionFromChat']>) => {
        state.actionFromChat = action.payload;
    },

    /**
     * Отправка результата уведомления с предложением
     * @param state хранилище состояний
     * @param action.payload булеан флаг
     */

    sendOfferNotifyRes: (state: TState, action: PayloadAction<TState['submitOfferNotify']>) => {
        state.submitOfferNotify = action.payload;
    },

    /**
     * Установка команды из истории в поле инпута
     * @param state хранилище состояний
     * @param action.payload комадна
     */

    setCommand: (state: TState, action: PayloadAction<TState['setCommand']>) => {
        state.setCommand = action.payload;
    },

    /**
     * Отправка сообщений начинающихся со слеша в хранилище команд
     * @param state хранилище состояний
     * @param action.payload комадна
     */

    saveCommand: (state: TState, action: PayloadAction<TState['saveCommand']>) => {
        state.saveCommand = action.payload;
    },

    /**
     * Отправка события для обработки чата
     * @param state хранилище состояний
     * @param action.payload булеан флаг о необходимости обработки
     */

    handleChat: (state: TState, action: PayloadAction<TState['handleChat']>) => {
        state.handleChat = action.payload;
    },

    /**
     * Отправка сообщения по event submit
     * @param state хранилище состояний
     * @param action.payload сообщение
     */

    submitMessage: (state: TState, action: PayloadAction<string>) => {
        state.newMessageSubmit = action.payload;
    },

    /**
     * Отправка клика на лейбл в чате
     * @param state хранилище состояний
     * @param action.payload тип клика
     */

    typeLabelClick: (state: TState, action: PayloadAction<string>) => {
        state.typeLabelClick = action.payload;
    },

    /**
     * Отправка конфига чата
     * @param state хранилище состояний
     * @param action.payload конфиг чата
     */

    submitConfig: (
        state: TState,
        action: PayloadAction<[TFontConfig, TSizeConfig, TLabelsConfig]>,
    ) => {
        state.newChatConfig = action.payload;
    },

    /**
     * Отправка состояния другого лейбла
     * @param state хранилище состояний
     * @param action.payload состояние другого лейбла
     */

    checkedOtherLabel: (
        state: TState,
        action: PayloadAction<{
            checked: boolean;
            emitId: string;
        }>,
    ) => {
        state.checkedOtherLabel = action.payload;
    },

    currentLocation: (state: TState, action: PayloadAction<string>) => {
        state.currentLocation = action.payload;
    },

    /**
     * Отправка действия по реанемации
     * @param state хранилище состояний
     * @param action.payload выбранное действие
     */

    chooseReanimationAction: (state: TState, action: PayloadAction<boolean>) => {
        state.isReanimationSubmitted = action.payload;
    },

    /**
     * Если кончился таймер, то игрока нужно перекинуть в место спавна
     * @param state хранилище состояний
     * @param action.payload выбранное действие
     */

    reanimationSubmitted: (state: TState, action: PayloadAction<boolean>) => {
        state.isAmbulanceNotArrived = action.payload;
    },

    /**
     * Отправка выбранного ответа
     * @param state хранилище состояний
     * @param action.payload выбранный ответ
     */

    selectedAnswer: (state: TState, action: PayloadAction<number>) => {
        state.selectedAnswer = action.payload;
    },

    /**
     * Открывыаем/закрываем лог убийств
     * @param state хранилище состояний
     * @param action.payload boolean, true - открываем, false - закрываем
     */

    openMurderLog(state: TState, action: PayloadAction<boolean>) {
        state.openMurderLogs = action.payload;
    },

    /**
     * Телепортирум/Телепортируемся к определенному игроку
     * @param state хранилище состояний
     * @param action.payload emitId игрока
     */

    sendPlayerSearchQuery(state: TState, action: PayloadAction<string>) {
        state.playerSearchQuery = action.payload;
    },

    /**
     * Телепортирум/Телепортируемся к определенному игроку
     * @param state хранилище состояний
     * @param action.payload emitId игрока
     */

    sendToggleDateSort(state: TState, action: PayloadAction<boolean>) {
        state.toggleDateSort = action.payload;
    },

    /**
     * Телепортирум/Телепортируемся к определенному игроку
     * @param state хранилище состояний
     * @param action.payload emitId игрока
     */

    teleportToThePlayer(state: TState, action: PayloadAction<string>) {
        state.teleportToThePlayer = action.payload;
    },

    /**
     * Показывать/Скрывать документы
     * @param state хранилище состояний
     * @param action.payload true - показывать, false - не показывать
     */

    toggleDocuments: (state: TState, action: PayloadAction<TState['switchDocument']>) => {
        state.switchDocument = action.payload;
    },

    /**
     * Отправляет текущую строчку инпута в чате
     * @param state хранилище состояний
     * @param action.payload строка запроса
     */

    sendCommandSearch: (state: TState, action: PayloadAction<TState['commandSearch']>) => {
        state.commandSearch = action.payload;
    },
};

const selectors = getSelectors(initialState, [
    'hideInfoNotify',
    'currentOrganization',
    'switchOrganization',
    'switchInteractDot',
    'interactDotConfig',
    'setCommand',
    'openChat',
    'switchMobile',
    'otherLabels',
    'labelsConfig',
    'chatLabel',
    'sizes',
    'sizeConfig',
    'fontConfig',
    'quests',
    'userLabel',
    'mapConfig',
    'greenZoneFlag',
    'isAmbulanceNotArrived',
    'microFlag',
    'microBtn',
    'commandList',
    'switchSpeedometer',
    'locale',
    'commandHints',
    'messages',
    'newMessage',
    'deathInfo',
    'deathTimeout',
    'interlocutor',
    'post',
    'employerMessage',
    'openDialogWindow',
    'answers',
    'adminMessages',
    'openMurderLogs',
    'tableColumns',
    'tableValues',
    'isReanimationSubmitted',
    'switchDocument',
    'currentDocument',
    'interactionModal',
    'statusModal',
    'switchCrosshair',
    'isOpenedRadialMenu',
]);

const HudSlice = createSlice({
    name: 'HUD',
    initialState,
    reducers: {
        ...selectors,
        ...localReducers,
        ...cefReducers,
    },
    selectors: selectors,
});

export default HudSlice;

type HudActions = Omit<typeof HudSlice.actions, keyof typeof localReducers>;
type HudAction = ActionsToMap<HudActions>;
type HudSelectors = typeof HudSlice.selectors;
type HudSelector = SelectorsToMap<HudSelectors, (typeof HudSlice)['name']>;

export type { HudAction, HudSelector };
