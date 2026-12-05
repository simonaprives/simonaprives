import {useMemo} from 'react'
import getVideoId from 'get-video-id'
import {Box, Card, Stack, Text} from '@sanity/ui'
import type {StringInputProps} from 'sanity'

/**
 * URL input that validates Vimeo IDs and shows an embed preview.
 */
export default function VimeoUrlInput(props: StringInputProps) {
  const {value, schemaType} = props
  const parsed = useMemo(
    () => (value ? getVideoId(value) : {id: undefined, service: undefined}),
    [value],
  )
  const isVimeo = Boolean(parsed.id && parsed.service === 'vimeo')
  const isInvalid = Boolean(value) && !isVimeo

  return (
    <Stack space={3}>
      {props.renderDefault(props)}

      {isInvalid && (
        <Text size={1} muted>
          Paste a full Vimeo URL (e.g. https://vimeo.com/661763692). YouTube and other hosts are not
          supported.
        </Text>
      )}

      {isVimeo && parsed.id && (
        <Card border radius={2} overflow="hidden" tone="transparent">
          <Box style={{position: 'relative', paddingTop: '56.25%', background: '#111'}}>
            <iframe
              title={schemaType.title || 'Vimeo preview'}
              src={`https://player.vimeo.com/video/${parsed.id}`}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                border: 0,
              }}
              allow="fullscreen; picture-in-picture"
              allowFullScreen
            />
          </Box>
          <Box padding={2}>
            <Text size={1} muted>
              Vimeo ID {parsed.id}
            </Text>
          </Box>
        </Card>
      )}
    </Stack>
  )
}
