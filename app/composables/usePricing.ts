import { apiClient } from '@/repository/api'
import type { Price } from '@/types/pricing'

export const getPriceTiers = (list: Price[]) =>
  list
    .filter(({ title }) => title !== 'Test Units')
    .sort((a, b) => a.minimum_units - b.minimum_units)

export default function usePricing() {
  const prices = useState<Price[] | null>('prices', () => null)
  const priceNotes = [
    'The minimum payment is ₦500 via cash deposit / mobile bank transfer. Any payment less than this will not be credited.',
    'All networks: MTN, Airtel, Glo and T2 are charged 4 units per SMS page (160 characters)',
  ]

  const fetchPrices = async () => {
    if (prices.value?.length) return
    try {
      const response = await apiClient.payment.fetchPrices()
      prices.value = response.status === 1 ? getPriceTiers(response.data) : []
    } catch {
      prices.value = []
    }
  }

  return {
    prices,
    priceNotes,
    fetchPrices,
  }
}
