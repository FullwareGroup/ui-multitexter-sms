import type { OtpChallenge } from '@/types/auth'

export type OtpChannel = 'phone' | 'email' | 'login'

export interface OtpFlow {
  channel: OtpChannel
  email: string
  mobileNumber: string
  password: string
  challenge: Partial<OtpChallenge>
  codeSent: boolean
  notice: string
}

export default function useOtpFlow() {
  const flow = useState<OtpFlow | null>('otp-flow', () => null)

  const startOtpFlow = (next: OtpFlow) => {
    flow.value = next
    return navigateTo('/verify-otp')
  }

  const clearOtpFlow = () => {
    flow.value = null
  }

  return { flow, startOtpFlow, clearOtpFlow }
}
