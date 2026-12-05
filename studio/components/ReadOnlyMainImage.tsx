import React, {useEffect, useRef} from 'react'
import {useFormValue, useClient} from 'sanity'

// Small read-only input component that displays the first image in `images`.
// It also auto-syncs that image into the top-level `mainImage` field by
// patching the document when the first image changes.
export default function ReadOnlyMainImage() {
  const client = useClient({apiVersion: '2023-01-01'})
  // Support multiple gallery field names: `images` (array of image/video objects),
  // `images1` (array of artwork items that may contain `mainImage`), and
  // `videos` (galleryVideo items with optional poster images).
  const images = useFormValue(['images']) as any[] | undefined
  const images1 = useFormValue(['images1']) as any[] | undefined
  const videos = useFormValue(['videos']) as any[] | undefined
  const main = useFormValue(['mainImage']) as any | undefined
  const id = useFormValue(['_id']) as string | undefined

  function imageFromGalleryVideo(item: any) {
    if (!item?.poster?.asset) return undefined
    return {...item.poster, alt: item.alt || item.poster.alt}
  }

  // Prefer the first real image in `images` (skip galleryVideo items unless they
  // have a poster). Fall back to nested mainImage on on-paper items, or video posters.
  let first: any | undefined
  if (images && images.length > 0) {
    for (const item of images) {
      if (!item) continue
      if (item._type === 'galleryVideo') {
        first = imageFromGalleryVideo(item)
        if (first) break
        continue
      }
      if (item.asset) {
        first = item
        break
      }
    }
  }
  if (!first && images1 && images1.length > 0) {
    const item = images1[0]
    first = item && item.mainImage ? item.mainImage : undefined
  }
  if (!first && videos && videos.length > 0) {
    for (const item of videos) {
      if (!item) continue
      first = imageFromGalleryVideo(item) || (item.mainImage?.asset ? item.mainImage : undefined)
      if (first) break
    }
  }
  const prevRef = useRef<string | undefined>(undefined)

  // Auto-sync: when the first image asset ref changes, patch the document's
  // `mainImage` to match. Use a ref to avoid duplicate patches.
  useEffect(() => {
  const firstRef = first?.asset?._ref
    if (!id) return
    if (!firstRef) return
    const mainRef = main?.asset?._ref
    if (mainRef === firstRef) return
    if (prevRef.current === firstRef) return
    prevRef.current = firstRef

    // Patch the document to set mainImage to the first image (or nested mainImage)
    // Ensure we have both asset and alt text before syncing
    const altText = first?.alt || first?.asset?.alt || `Image from gallery`
    const imageToSync = {
      ...first,
      alt: altText
    }
    
    client
      .patch(id)
      .set({mainImage: imageToSync})
      .commit()
      .catch(() => {
        // ignore; syncing is a convenience, not critical
      })
  }, [client, first, id, main])

  let src: string | undefined
  try {
  const ref = first?.asset?._ref
    if (typeof ref === 'string' && ref.startsWith('image-')) {
      // ref example: image-<id>-<width>x<height>-png
      const rest = ref.slice(6)
      const parts = rest.split('-')
      const ext = parts.pop()
      const idAndDims = parts.join('-')
      const filename = `${idAndDims}.${ext}`
      // Prefer to read project/dataset from the client config so this works
      // across environments.
      try {
        const cfg = client.config() as any
        const projectId = cfg.projectId || 'xkgmhl6j'
        const dataset = cfg.dataset || 'production'
        src = `https://cdn.sanity.io/images/${projectId}/${dataset}/${filename}`
      } catch (err) {
        const projectId = 'xkgmhl6j'
        const dataset = 'production'
        src = `https://cdn.sanity.io/images/${projectId}/${dataset}/${filename}`
      }
    }
  } catch (err) {
    // swallow
  }

  return (
    <div style={{padding: '0.5rem'}}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt="Main image" style={{maxWidth: '100%', height: 'auto', display: 'block'}} />
      ) : (
        <div style={{color: '#666'}}>No main image — add images and the first one will be shown here.</div>
      )}
    </div>
  )
}
