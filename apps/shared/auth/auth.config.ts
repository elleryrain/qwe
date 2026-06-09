export const authPages = {
  login: "login",
  registration: "registration",
  "registration-confirm": "registration-confirm",
  "promo-code": "promo-code",
  "pwd-reset": "pwd-reset",
  "pwd-reset-confirm": "pwd-reset-confirm",
  "new-pwd": "new-pwd",
};

export const authForms = {
  register: "register",
  resetPwd: "resetPwd",
  login: "login",
};

export const authFlows = {
  authRegFlow: [authPages["registration-confirm"], authPages["promo-code"]],
  authPwdRestFlow: [authPages["pwd-reset-confirm"], authPages["new-pwd"]],
} as const;

