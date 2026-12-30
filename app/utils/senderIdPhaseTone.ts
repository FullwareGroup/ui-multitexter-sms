import type { SenderIdPhase } from '@/types/sender-id'

const tones: Record<SenderIdPhase, string> = {
  in_progress: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
  approved: 'bg-green-500/10 text-green-700 dark:text-green-400',
  rejected: 'bg-red-500/10 text-red-700 dark:text-red-400',
}

export default function senderIdPhaseTone(phase: SenderIdPhase) {
  return tones[phase] ?? tones.in_progress
}
