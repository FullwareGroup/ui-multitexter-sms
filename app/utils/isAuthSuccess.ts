import type { AuthSuccessRes } from '@/types/auth'

export default function (response: object): response is AuthSuccessRes {
  return 'token' in response && !!response.token
}
