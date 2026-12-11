import { useEffect } from 'react'

export interface PageMeta {
  title: string
  description?: string
}

/**
 * Sincroniza metadatos del documento sin librerías externas.
 * Útil para títulos por ruta y, en el futuro, otras meta editables vía DOM.
 */
export function useSyncPageMeta(meta: PageMeta): void {
  const { title, description } = meta

  useEffect(() => {
    const previousTitle = document.title
    const descriptionElement = document.querySelector('meta[name="description"]')
    const previousDescription =
      descriptionElement instanceof HTMLMetaElement ? descriptionElement.content : null

    document.title = title

    if (description !== undefined && descriptionElement instanceof HTMLMetaElement) {
      descriptionElement.content = description
    }

    return () => {
      document.title = previousTitle
      if (
        description !== undefined &&
        descriptionElement instanceof HTMLMetaElement &&
        previousDescription !== null
      ) {
        descriptionElement.content = previousDescription
      }
    }
  }, [title, description])
}
