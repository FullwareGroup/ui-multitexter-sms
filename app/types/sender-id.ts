export type SenderIdPhase = 'in_progress' | 'approved' | 'rejected'

export interface SenderIdCurrentStatus {
  code: string
  label: string
  phase: SenderIdPhase
  sendable: boolean
  reason: string | null
  next_step: string | null
  turnaround: string | null
  changed_at: string | null
}

export interface SenderId {
  business_nature: string
  cac_number: string
  can_resubmit: boolean
  company_name: string
  current_status: SenderIdCurrentStatus
  date_registered: string
  first_used_at: string | null
  id: number
  rejection_reason: string | null
  sample_message: string
  sender: string
  service_description: string
  status: number
  status_changed_at: string | null
  status_code: string
  status_name: string
  userid: number
}

export interface SenderIdRes {
  data: SenderId[]
  status: number
}

export interface SenderIdTimelineEvent {
  code: string
  label: string
  reason: string | null
  actor: 'you' | 'admin' | 'system'
  at: string
}

export interface SenderIdTimeline {
  can_resubmit: boolean
  current_status: SenderIdCurrentStatus
  first_used_at: string | null
  id: number
  sender: string
  status_changed_at: string | null
  submitted_at: string
  timeline: SenderIdTimelineEvent[]
}

export interface SenderIdTimelineRes {
  data: SenderIdTimeline
  msg?: string
  status: number
}

export interface CreateSenderIdReq {
  senderName: string
  companyName: string
  cacNumber: string
  businessNature: string
  serviceDescription: string
  sampleMessage: string
  licenceDoc?: Blob
  cacDoc: Blob
}

export interface CreateSenderIdRes {
  existing_id?: number
  msg: string
  status: number
}

export interface DeleteSenderIdRes {
  msg: string
  status: number
}
