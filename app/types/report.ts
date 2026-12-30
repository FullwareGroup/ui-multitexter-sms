export interface DeliveryReport {
  content: string
  disptachtime: string
  messageid: number
  recipient: string
  remotemsgid: string
  sender_name: string
  status: string
}

export interface DeliveryReportRes {
  data: DeliveryReport[]
  page: number
  rows: number
  total: number
  status: number
}
export interface FilterDeliveryReportReq {
  status?: number
  endDate?: string
  recipient?: string
  sender?: string
  startDate?: string
  page?: number
}

export type ReportRequestState =
  'pending' | 'processing' | 'ready_to_download' | 'failed'

export interface RequestReportReq {
  startDate: string
  endDate: string
  senderName?: string
  recipients?: string
  status?: number
}

export interface RequestReportRes {
  msg: string
  status: number
  request_id?: number
  state?: ReportRequestState
  duplicate?: boolean
}

export interface UpdateReportToLatestRes {
  msg: string
  status: number
  state?: ReportRequestState
}
