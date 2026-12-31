import type { HttpClient } from '../http'
import { apiRoutes } from '../api-routes'
import type { User } from '@/types/user'
import type {
  ActiveSession,
  ChallengeRes,
  ForgotPasswordRes,
  LoginReq,
  LoginRes,
  OtpRes,
  RegisterReq,
  ResetCodeCheckRes,
  ResetPasswordReq,
  VerifyCodeRes,
  VerifyEmailReq,
  VerifyPhoneReq,
} from '@/types/auth'

const credentialCheck = { skipLogoutOn401: true }

export const authApi = (http: HttpClient) => ({
  register: (body: RegisterReq) =>
    http.post<ChallengeRes>(apiRoutes.auth.register, body, credentialCheck),
  verifyPhone: (body: VerifyPhoneReq) =>
    http.post<VerifyCodeRes>(apiRoutes.auth.verifyPhone, body, credentialCheck),
  resendSms: (mobile_number: string) =>
    http.post<ChallengeRes>(
      apiRoutes.auth.resendSms,
      { mobile_number },
      credentialCheck,
    ),
  sendEmailCode: (email: string) =>
    http.post<ChallengeRes>(
      apiRoutes.auth.sendEmailCode,
      { email },
      credentialCheck,
    ),
  verifyEmail: (body: VerifyEmailReq) =>
    http.post<VerifyCodeRes>(apiRoutes.auth.verifyEmail, body, credentialCheck),
  login: (body: LoginReq) =>
    http.post<LoginRes>(apiRoutes.auth.login, body, credentialCheck),
  verifyLogin: (body: VerifyEmailReq) =>
    http.post<VerifyCodeRes>(apiRoutes.auth.verifyLogin, body, credentialCheck),
  session: () => http.get<OtpRes<User>>(apiRoutes.auth.session),
  logout: () =>
    http.post<OtpRes>(apiRoutes.auth.logout, undefined, credentialCheck),
  sessions: () => http.get<OtpRes<ActiveSession[]>>(apiRoutes.auth.sessions),
  revokeSession: (id: number) =>
    http.post<OtpRes>(apiRoutes.auth.revokeSession(id)),
  revokeAllSessions: () => http.post<OtpRes>(apiRoutes.auth.revokeAllSessions),
  forgotPassword: (email: string) =>
    http.post<ForgotPasswordRes>(
      apiRoutes.auth.forgotPassword,
      { email },
      credentialCheck,
    ),
  resetCodeCheck: (token: string) =>
    http.get<ResetCodeCheckRes>(
      apiRoutes.auth.checkResetCode(token),
      credentialCheck,
    ),
  resetPassword: (body: ResetPasswordReq) =>
    http.post<boolean>(apiRoutes.auth.resetPassword, body, credentialCheck),
})
