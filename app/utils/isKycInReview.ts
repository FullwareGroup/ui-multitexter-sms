const IN_REVIEW = ['kyc_submitted', 'under_review']

export default function isKycInReview(status: string | null | undefined) {
  return IN_REVIEW.includes(status ?? '')
}
