// Constants
import { OS_KEYS } from '@/constants/os'

// Types
import type { OsKey } from '@/types/projects'

export function isOsKey(value: string): value is OsKey {
  return (OS_KEYS as readonly string[]).includes(value)
}
