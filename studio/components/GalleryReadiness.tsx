import {Badge, Box, Card, Flex, Stack, Text} from '@sanity/ui'
import {CheckmarkCircleIcon, CircleIcon} from '@sanity/icons'
import type {ObjectInputProps} from 'sanity'

type Check = {
  id: string
  label: string
  done: boolean
}

function slugReady(slug: unknown) {
  return Boolean(slug && typeof slug === 'object' && 'current' in slug && (slug as {current?: string}).current)
}

function galleryItemReady(item: any, kind: 'paper' | 'exhibit' | 'video') {
  if (!item) return false
  if (kind === 'paper') {
    return Boolean(item.mainImage?.asset && (item.title || item.mainImage?.alt))
  }
  if (item._type === 'galleryVideo' || kind === 'video') {
    return Boolean(item.videoUrl && item.alt)
  }
  // exhibit image (mainImage shape)
  return Boolean(item.asset && item.alt)
}

function buildChecks(schemaName: string, value: Record<string, any> | undefined): Check[] {
  const doc = value || {}
  const checks: Check[] = [
    {id: 'title', label: 'Title', done: Boolean(doc.title && String(doc.title).trim())},
  ]

  if (schemaName === 'artworkExhibits' || schemaName === 'artworkOnPaper') {
    checks.push({id: 'slug', label: 'Slug', done: slugReady(doc.slug)})
  }

  if (schemaName === 'artworkOnPaper') {
    const items = Array.isArray(doc.images1) ? doc.images1 : []
    checks.push({
      id: 'gallery',
      label: items.length ? `Gallery (${items.length} piece${items.length === 1 ? '' : 's'})` : 'Gallery has at least one piece',
      done: items.length > 0 && items.every((item: any) => galleryItemReady(item, 'paper')),
    })
    checks.push({
      id: 'mainImage',
      label: 'Main image (from first piece)',
      done: Boolean(doc.mainImage?.asset),
    })
  }

  if (schemaName === 'artworkExhibits') {
    const items = Array.isArray(doc.images) ? doc.images : []
    checks.push({
      id: 'gallery',
      label: items.length ? `Gallery (${items.length} item${items.length === 1 ? '' : 's'})` : 'Gallery has at least one item',
      done: items.length > 0 && items.every((item: any) => galleryItemReady(item, 'exhibit')),
    })
    checks.push({
      id: 'mainImage',
      label: 'Main image (from first image/poster)',
      done: Boolean(doc.mainImage?.asset),
    })
  }

  if (schemaName === 'artworksInMotion') {
    const items = Array.isArray(doc.videos) ? doc.videos : []
    checks.push({
      id: 'gallery',
      label: items.length ? `Gallery (${items.length} video${items.length === 1 ? '' : 's'})` : 'Gallery has at least one video',
      done: items.length > 0 && items.every((item: any) => galleryItemReady(item, 'video')),
    })
    checks.push({
      id: 'mainImage',
      label: 'Main image (from first poster)',
      done: Boolean(doc.mainImage?.asset),
    })
  }

  return checks
}

/**
 * Top-of-form readiness checklist for gallery documents.
 */
export default function GalleryReadiness(props: ObjectInputProps) {
  const schemaName = props.schemaType.name
  const checks = buildChecks(schemaName, props.value as Record<string, any> | undefined)
  const doneCount = checks.filter((c) => c.done).length
  const complete = checks.length > 0 && doneCount === checks.length

  return (
    <Stack space={4}>
      <Card border padding={3} radius={2} tone={complete ? 'positive' : 'transparent'}>
        <Stack space={3}>
          <Flex align="center" justify="space-between" gap={3}>
            <Text size={1} weight="semibold">
              Ready to publish?
            </Text>
            <Badge tone={complete ? 'positive' : 'default'} fontSize={1}>
              {doneCount}/{checks.length}
            </Badge>
          </Flex>
          <Stack space={2}>
            {checks.map((check) => (
              <Flex key={check.id} align="center" gap={2}>
                <Box style={{display: 'flex'}}>
                  {check.done ? (
                    <CheckmarkCircleIcon style={{color: 'var(--card-badge-positive-fg-color)'}} />
                  ) : (
                    <CircleIcon style={{opacity: 0.45}} />
                  )}
                </Box>
                <Text size={1} muted={!check.done}>
                  {check.label}
                </Text>
              </Flex>
            ))}
          </Stack>
          {!complete && (
            <Text size={1} muted>
              Finish the items above so this gallery shows correctly on the site.
            </Text>
          )}
        </Stack>
      </Card>
      {props.renderDefault(props)}
    </Stack>
  )
}

export const GALLERY_READINESS_TYPES = new Set([
  'artworkExhibits',
  'artworkOnPaper',
  'artworksInMotion',
])
