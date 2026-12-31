import type { HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type { KycStatusRes, KycSubmitRes, KycUpdateRes } from '@/types/kyc'

export const KycApi = (http: HttpClient) => ({
  fetchStatus: () => http.get<KycStatusRes>(apiRoutes.kyc.status),
  submit: (formData: FormData) =>
    http.post<KycSubmitRes>(apiRoutes.kyc.submit, formData),
  updateSubmission: (formData: FormData) =>
    http.post<KycUpdateRes>(apiRoutes.kyc.submission, formData),
})
