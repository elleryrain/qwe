export const MobileEvents = {
  openMob: 'MobileEvents:openMob',
  closeMob: 'MobileEvents:closeMob',
  toggleMob: 'MobileEvents:toggleMob',

  openApp: 'MobileEvents:openApp',
  closeApp: 'MobileEvents:closeApp',
  redirectRoute: 'MobileEvents:redirectRoute',

  addNotify: 'MobileEvents:addNotify',

  getCurrentPhoneNumber: 'MobileEvents:getCurrentPhoneNumber',

  attachMobile: 'MobileEvents:attachMobile',
};

export const BankEvents = {
  transfer: 'BankEvents:transfer',
  getAllWallets: 'BankEvents:getAllWallets',
  getAllOperations: 'BankEvents:getAllOperations',
};

export const SimCardEvents = {
  getSimCardInfo: 'SimCardEvents:getSimCardInfo',
  getSimcardByStaticId: 'SimCardEvents:getSimcardByStaticId',
  fillSimCard: 'SimCardEvents:fillSimCard',
  getMainSimcardBalance: 'SimcardEvents:getMainSimcardBalance',
};

export const AutoEvents = {
  getPlayerCars: 'AutoEvents:getPlayerCars',
  spawnCar: 'AutoEvents:spawnCar',
};

export const MessagesEvents = {
  getDialogByNumberPhone: 'MessagesEvents:getDialogByNumberPhone',
  getInterlocutorInfo: 'MessagesEvents:getInterlocutorInfo',
  getAllPreviews: 'MessagesEvents:getAllPerviews',
  getMessages: 'MessagesEvents:getMessages',
  getLastPageMessages: 'MessagesEvents:getLastPageMessages',
  createNewMessage: 'MessagesEvents:createNewMessage',
  createNewMessageWithContact: 'MessagesEvents:createNewMessageWithContact',
  blockDialog: 'MessagesEvents:blockDialog',
  createAccount: 'MessagesEvents:createAccount',
  deleteMessage: 'MessagesEvents:deleteMessage',
};

export const CallEvents = {
  getAllContactsWithoutDialog: 'CallEvents:getAllContactsWithoutDialog',
  getAllContacts: 'CallEvents:getAllContacts',
  getContactInfo: 'CallEvents:getContactInfo',
  getContactInfoForCallByPhoneNumber: 'CallEvents:getContactInfoForCallByPhoneNumber',
  getCalls: 'CallEvents:getCalls',

  callToPlayerByContactId: 'CallEvents:callToPlayerByContactId',
  callToPlayerByNumber: 'CallEvents:callToPlayerByNumber',
  callRequest: 'CallEvents:callRequest',
  dropCall: 'CallEvents:dropCall',
  dropClientCall: 'CallEvents:dropClientCall',
  isAbleToCall: 'CallEvents:isAbleToCall',
  setCallState: 'CallEvents:setCallState',

  createNewContact: 'CallEvents:createNewContact',
  toggleBlockContact: 'CallEvents:toggleBlockContact',
  changeContact: 'CallEvents:changeContact',
  deleteContactByNumberPhone: 'CallEvents:deleteContact',
};
