import { useEffect } from 'react'

export function useDocumentMeta({ title, description }) {
  useEffect(() => {
    if (title) {
      document.title = title
    }
    if (description) {
      let meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', description)
      }
      const ogTitle = document.querySelector('meta[property="og:title"]')
      if (ogTitle && title) ogTitle.setAttribute('content', title)
      const ogDesc = document.querySelector('meta[property="og:description"]')
      if (ogDesc) ogDesc.setAttribute('content', description)
    }
  }, [title, description])
}
