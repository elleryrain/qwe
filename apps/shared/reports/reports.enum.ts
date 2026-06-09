export enum SenderType {
  USER = 'user',
  CHAT_BOT = 'chatBot',
  ADMIN = 'admin',
  SYSTEM = 'system',
  USER_IN_REQUEST = 'user-in-request',
}

export enum DialogStatus {
  NEW = 'new',
  IN_PROGRESS = 'in-progress',
  RESOLVED = 'resolved',
}

export enum ReportDialogType {
  COMPLAINT = 'complaint',
  TECHNICAL_ISSUE = 'technical_issue',
  QUESTION = 'question',
}
