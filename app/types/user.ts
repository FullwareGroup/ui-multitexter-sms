export interface ActivateUserReq {
  activation_code: string
}

export interface ActivateUserRes {
  msg: string
  status: number
}

export interface RequestVerificationLinkRes {
  status: number
  msg: string
  data: {
    msg: string
  }
}

export interface User {
  id: number
  firstname: string
  lastname: string
  email: string
  company_name: string | null
  mobile_number: string
  user_status_id: number
  activated: number
  phone_verified: boolean
  email_verified: boolean
  suspended: boolean
  kyc_status: string | null
  api_token: string
}

export interface UserDetail {
  activated: number
  balance: string
  bundle: {
    bundlebalance: number
    expire: boolean
    isbundle: number
  }
  created: string
  displayname: string
  email: string
  freesms: number
  fullname: string
  lastmessage: string
  mobilenumber: string
  userid: number
  messages_sent: number
  sender_id_status: string
  suspended: boolean
  kyc_status: string | null
  company_name: string | null
  user_status_id: number
  flagged: boolean
  email_verified_at: string
  phone_verified_at: string | null
  last_login_at: string | null
  pending_deletion: boolean
  deletion_requested_at: string | null
  deletion_date: string | null
}

export interface UserDetailRes {
  success: UserDetail
}

export interface ChangePasswordReq {
  current_password: string
  password: string
  password_confirmation: string
}

export interface ChangePasswordRes {
  status: number
  msg: string
}

export interface DeleteAccountReq {
  password: string
}
export interface DeleteAccountRes {
  status: number
  msg: string
  deletion_date: string
  balance_forfeited: number
}
export interface ReactivateAccountRes {
  status: number
  msg: string
}
export interface RotateApiKeyReq {
  current_password: string
}
export interface RotateApiKeyRes {
  status: number
  msg: string
  api_token?: string
}
