import { useEffect } from 'react'

const SITE_NAME = 'Kashi Tourism Portal'

export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | Discover Varanasi`
  }, [title])
}
