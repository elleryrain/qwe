export type TReportType = 'complaint' | 'technical_issue' | 'question' | 'quick_report';
export type TMessageType = 'system' | 'user';

export type TReportDTO = {
  static_id: string;
  report_type: TReportType;
};

export type TMessageDTO = {
  report_id: number;
  message: string;
  message_type: TMessageType;
  sender_id: number;
};

export type TDBReport = {
  rep_id: number;
  rep_rating: number | null;
  rep_report_type: string;
  rep_person_id: number;
  rep_admin_id: number | null;
  rep_created_at: Date;
  rep_closed_report: Date | null;

  rm_id?: number;
  rm_message?: string;
  rm_sender_id?: number;
  rm_report_id?: number;
};
