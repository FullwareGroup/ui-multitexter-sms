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

export interface ReportRequest {
  id: number
  status: ReportRequestState
  downloadable: boolean
  retain_file_until: string | null
  comment: string | null
  update_to_latest_count: number
  update_to_latest_max_times: number
  can_update_to_latest: boolean
  filters: {
    dlr_status: number
    date_from: string | null
    date_to: string | null
    sender: string | null
    mobile_number: string | null
  }
  created_at: string
}

export interface ReportRequestsRes {
  msg: string
  status: number
  data: {
    summary: Record<ReportRequestState | 'total', number>
    requests: {
      current_page: number
      data: ReportRequest[]
    }
  }
}

export interface UpdateReportToLatestRes {
  msg: string
  status: number
  state?: ReportRequestState
}
