// Components
import SelectOsDropdown from '../dropdowns/SelectOsDropdown'

// React
import { useState } from 'react'

// Types
import type { Platform } from '@/types/projects'

// Utils
import { isOsKey } from '@/utils/os'
import { hasDownloadUrl } from '@/utils/platforms'

interface Props {
  text: string
  inDevelopment: boolean
  imgAltText: string
  dropdownSelectOsTitle: string
  platforms: Platform[]
}

export default function DownloadButton({
  text,
  inDevelopment,
  imgAltText,
  dropdownSelectOsTitle,
  platforms
}: Props) {
  const [isOpen, setIsOpen] = useState(false)

  const handleDownload = (selectedOs: string) => {
    setIsOpen(false)

    if (!isOsKey(selectedOs)) return

    const platform = platforms.find(({ os }) => os === selectedOs)

    if (platform === undefined || platform.downloadURL === null) return

    const $a = document.createElement('a')

    $a.setAttribute('href', platform.downloadURL)
    $a.click()
    $a.remove()
  }

  const availableOs = platforms
    .filter(hasDownloadUrl)
    .map(({ os }) => os)
    .filter(isOsKey)

  return (
    <div className="relative inline-block">
      <button
        disabled={inDevelopment}
        onClick={() => {
          setIsOpen(!isOpen)
        }}
        className={`
          w-full px-6 py-2.5 border rounded-lg border-neutral-400
          hover:border-neutral-500 dark:border-neutral-700
          dark:hover:border-neutral-600 hover:cursor-pointer dark:text-white
          disabled:cursor-not-allowed disabled:opacity-60 text-neutral-800
        `}
      >
        <div className="flex flex-row items-center justify-center gap-2">
          <span className="text-base">{text}</span>
          <img
            src="/icons/download-arrow.svg"
            alt={imgAltText}
            width={26}
            height={25}
            decoding="async"
            loading="lazy"
            fetchPriority="auto"
            className="invert-0 dark:invert"
          />
        </div>
      </button>

      <SelectOsDropdown
        dropdownSelectOsTitle={dropdownSelectOsTitle}
        availableOs={availableOs}
        isOpen={isOpen}
        onSelect={handleDownload}
        onClose={() => {
          setIsOpen(false)
        }}
      />
    </div>
  )
}
