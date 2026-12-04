export interface DraftMessage {
  created: string
  displayname: string
  forcednd: number
  id: number
  message: string
  message_type_id: number
  recipient: string
  user_id: string
}

export interface DraftMessageRes {
  msg: DraftMessage
  status: number
}

export interface DraftMessagesRes {
  data: DraftMessage[]
  page: number
  rows: number
  status: number
  total: number
}

export interface SentMessage {
  content: string
  disptachtime: string
  id: number
  priority: number
  recipient: string
  sender_name: string
  status: string
  unit_charge: string
  volume: number
}

export interface SentMessageRes {
  data: SentMessage
  status: number
}

export interface SentMessagesRes {
  data: SentMessage[]
  page: number
  rows: number
  status: number
  total: number
}

export interface ScheduledMessage {
  country_id: number
  created: string
  delivery_status_id: number
  dispatchtime: string
  displayname: string
  forcednd: number
  icount: number
  id: number
  iscancel: number
  listids: string
  message: string
  message_type_id: number
  modified: string
  recipient: string
  recurrent_count: number
  recurrent_type: number
  remotemsgid: string
  scheduledstatus: string
  status: string
  total_sent: number
  user_id: number
  tag: number
}

export interface ScheduledMessageRes {
  data: ScheduledMessage
  status: number
}

export interface ScheduledMessagesRes {
  data: ScheduledMessage[]
  page: number
  rows: number
  status: number
  total: number
}

export interface ScheduledStatusRes {
  status: number
  msg: string
}

export interface MessageDeleteRes {
  status: number
  msg: string
}

export interface VerifiedSender {
  sender: string
}

export interface VerifiedSenderRes {
  data: VerifiedSender[]
  status: number
}

export interface SMSStatus {
  comment: string
  country_code: string
  created_at: string
  displayname: string
  file_path: string
  forcednd: number
  id: number
  message: string
  message_type_id: string
  remote_msg_id: string
  resume_no: number
  sms_type: number
  status: string
  user_id: number
}

export interface SMSStatusRes {
  data: {
    data: SMSStatus[]
    current_page: number
    per_page: number
    total: number
  }
  status: number
}

export interface QueuedSMS {
  id: string
  remotemsgids: string
  total_left: number
}

export interface QueuedSMSRes {
  data: QueuedSMS[]
  page: number
  rows: number
  status: number
  total: number
}

export interface SMSDetail {
  comment: string
  created_at: string
  displayname: string
  file_path: string
  id: number
  message: string
  message_type_id: number
  remote_msg_id: string
  status: string
  user_id: string
}

export interface SMSDetailRes {
  data: SMSDetail
  status: number
}

export interface MessageResendRes {
  status: number
  msg: string
}

export interface MessageRes {
  status: number
  msg: string
  bulk_id?: string
}

export interface QuickComposeDraft {
  senderName: string
  recipients: string
  message: string
}

export interface RecurrentType {
  id: number
  name: string
}

export interface MessageReq {
  id?: number
  senderName: string
  message: string
  recipients: string
  dnd: number
  listIds: string
  countryCode?: number
  messageType?: number
  source: string
  sendTime?: string
  recurrentType?: number
  recurrentCount?: number
  sendLater?: boolean
}

export type MessageIssueSeverity = 'error' | 'warning' | 'info'

export interface MessageValidationIssue {
  code: string
  severity: MessageIssueSeverity
  field: string
  message: string
  suggestion: string
  details?: {
    words?: string[]
    count?: number
    numbers?: string[]
    reasons?: Record<string, { count: number; numbers: string[] }>
  }
}

export interface MessageValidation {
  ok: boolean
  summary: { errors: number; warnings: number; info: number }
  issues: MessageValidationIssue[]
  sender: { name: string; route: string; registered: boolean }
  recipients: {
    checked: number
    valid: number
    invalid: number
    duplicates: number
    unsubscribed: number
    from_lists: number
    networks: Record<string, number>
  }
  fingerprint: string
  checked_at: string
  cached: boolean
}

export interface MessageValidateRes {
  status: number
  msg: string
  data: MessageValidation
}
