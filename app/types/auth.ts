import type { User } from '@/types/user'

export interface LoginReq {
  email: string
  password: string
}

export interface RegisterReq {
  firstname: string
  lastname: string
  email: string
  mobile_number: string
  password: string
  password_confirmation: string
  company_name?: string
  accept_terms: boolean
  promotional_consent?: boolean
  source?: string
  medium?: string
  campaign?: string
  ref?: number
}

export interface VerifyPhoneReq {
  mobile_number: string
  code: string
}

export interface VerifyEmailReq {
  email: string
  code: string
}

export interface OtpChallenge {
  destination: string
  expires_in: number
  retry_after: number
  remaining_sends: number
  can_resend: boolean
  email_fallback: boolean
}

export interface OtpRes<T = unknown> {
  status: number
  msg: string
  data?: T
}

export interface AuthSuccessRes extends OtpRes<User> {
  data: User
  token: string
  token_type: string
  expires_in: number
  expires_at: string
}

export type ChallengeRes = OtpRes<Partial<OtpChallenge>>

export type VerifyCodeRes = AuthSuccessRes | OtpRes<{ attempts_left?: number }>

export type LoginRes =
  AuthSuccessRes | (ChallengeRes & { deletion_date?: string })

export interface ActiveSession {
  id: number
  name: string
  current: boolean
  last_used_at: string | null
  expires_at: string | null
}

export interface ForgotPasswordRes {
  msg: string
  status: number
}

export interface ResetCodeCheckRes {
  status: number
  data: {
    id: number
    email: string
    emailhash: string
    resetcode: string
    ip4address: string
    browser: string
    created: null
    modified: string
  }
  msg: string
}

export interface ResetPasswordReq {
  email: string
  password: string
  password_confirmation: string
  token: string
}
