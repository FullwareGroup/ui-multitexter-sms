import { apiClient } from '@/repository/api'
import type { AuthSuccessRes } from '@/types/auth'
import { COOKIE_NAMES } from '@/repository/constant'

export default function useAuth() {
  const { user, userDetail } = storeToRefs(useUserStore())

  const persistSession = (response: AuthSuccessRes) => {
    const token = useCookie(COOKIE_NAMES.AUTH_TOKEN)
    token.value = response.token
    user.value = response.data
    clearBroadcastCache()

    fetchUserDetails(response.token)

    return navigateTo('/dashboard/compose-sms')
  }

  const validateSession = async () => {
    try {
      const response = await apiClient.auth.session()
      if (response.status === 1 && response.data) user.value = response.data
      return response.status === 1
    } catch {
      return false
    }
  }

  const fetchUserDetails = async (token?: string) => {
    try {
      const response = await apiClient.user.detail(
        token ? { authorization: `Bearer ${token}` } : undefined,
      )
      if (response) {
        userDetail.value = response.success
      }
    } catch {
      //
    }
  }

  return {
    persistSession,
    validateSession,
    fetchUserDetails,
  }
}
