export type KycAccountStatus =
  | 'never_kyc_before'
  | 'suspended'
  | 'kyc_submitted'
  | 'under_review'
  | 'additional_information_required'
  | 'rejected'
  | 'active'

export interface KycSubmission {
  id: number
  full_name: string
  nin_number: string
  nin_document_temporary_url: string | null
  residential_address: string
  proof_type: string | null
  proof_document_temporary_url: string | null
  additional_information: string | null
  status: string
  rejection_reason: string | null
  submitted_at: string
  reviewed_at: string | null
}

export interface KycStatus {
  suspended: boolean
  sending_blocked: boolean
  kyc_status: KycAccountStatus
  account_status: KycAccountStatus
  can_submit: boolean
  can_edit: boolean
  submission: KycSubmission | null
  accepted_proof_types: string[]
}

export interface KycStatusRes {
  status: number
  msg: string
  data?: KycStatus
}

export interface KycSubmitRes {
  status: number
  msg: string
  data?: {
    submission_id: number
    account_status: KycAccountStatus
  }
}

export interface KycUpdateRes {
  status: number
  msg: string
}
