import { apiClient } from '@/repository/api'
import type { SenderId } from '@/types/sender-id'

export default function useSenderIds() {
  const senderIds = useState<SenderId[] | null>('sender-ids', () => null)

  const senderOptions = computed(() => {
    const options = (senderIds.value ?? []).map(
      ({ sender, current_status }) => ({
        value: sender,
        disabled: !current_status.sendable,
        hint: current_status.sendable ? undefined : current_status.label,
      }),
    )
    return [
      ...options.filter((option) => !option.disabled),
      ...options.filter((option) => option.disabled),
    ]
  })

  const fetchSenderIds = async () => {
    try {
      const response = await apiClient.senderId.fetchSenderIds()
      senderIds.value = response.status === 1 ? (response.data ?? []) : []
    } catch {
      //
    }
  }

  return { senderIds, senderOptions, fetchSenderIds }
}
