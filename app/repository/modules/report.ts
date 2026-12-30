import type { HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type {
  DeliveryReportRes,
  FilterDeliveryReportReq,
  RequestReportReq,
  RequestReportRes,
  ReportRequestsRes,
  UpdateReportToLatestRes,
} from '@/types/report'

export const ReportApi = (http: HttpClient) => ({
  fetchReports: (page: number) =>
    http.get<DeliveryReportRes>(apiRoutes.report.lists(page)),
  filterReport: (body: FilterDeliveryReportReq) =>
    http.post<DeliveryReportRes>(apiRoutes.report.filter(body.page!), {
      delivery_status: body.status,
      endfrom: body.endDate,
      recipient: body.recipient,
      sender: body.sender,
      startfrom: body.startDate,
    }),
  requestReport: (body: RequestReportReq) =>
    http.post<RequestReportRes>(apiRoutes.report.request, {
      startfrom: body.startDate,
      endto: body.endDate,
      sender: body.senderName,
      mobile_number: body.recipients,
      dlr_status: body.status,
    }),
  fetchRequests: (page: number, perPage: number) =>
    http.get<ReportRequestsRes>(apiRoutes.report.requests(page, perPage)),
  downloadReport: (id: number) =>
    http.get<Blob>(apiRoutes.report.download(id), { responseType: 'blob' }),
  updateToLatest: (id: number) =>
    http.post<UpdateReportToLatestRes>(apiRoutes.report.updateToLatest(id)),
})
