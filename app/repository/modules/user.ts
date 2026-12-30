import type { ApiOptions, HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type {
  ActivateUserReq,
  ActivateUserRes,
  UserDetailRes,
  RequestVerificationLinkRes,
  ChangePasswordReq,
  ChangePasswordRes,
  DeleteAccountReq,
  DeleteAccountRes,
  ReactivateAccountRes,
  RotateApiKeyReq,
  RotateApiKeyRes,
} from '@/types/user'
import type { LoginReq } from '@/types/auth'

export const userApi = (http: HttpClient) => ({
  activate: (body: ActivateUserReq) =>
    http.post<RequestVerificationLinkRes>(apiRoutes.user.activate, body),
  resendActivationCode: (email: string) =>
    http.post<ActivateUserRes>(
      apiRoutes.user.resendActivation,
      { email },
      { skipLogoutOn401: true },
    ),
  detail: (options?: ApiOptions) =>
    http.post<UserDetailRes>(apiRoutes.user.detail, undefined, options),
  changePassword: (body: ChangePasswordReq) =>
    http.post<ChangePasswordRes>(apiRoutes.user.password, body, {
      skipLogoutOn401: true,
    }),
  deleteAccount: (body: DeleteAccountReq) =>
    http.post<DeleteAccountRes>(apiRoutes.user.deleteAccount, body, {
      skipLogoutOn401: true,
    }),
  reactivateAccount: (body: LoginReq) =>
    http.post<ReactivateAccountRes>(apiRoutes.user.reactivateAccount, body, {
      skipLogoutOn401: true,
    }),
  rotateApiKey: (body: RotateApiKeyReq) =>
    http.post<RotateApiKeyRes>(apiRoutes.user.rotateApiKey, body),
})
