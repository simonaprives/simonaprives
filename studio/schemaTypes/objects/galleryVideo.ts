import {defineField, defineType} from 'sanity'
import {VideoIcon} from '@sanity/icons'
import getVideoId from 'get-video-id'
import VimeoUrlInput from '../../components/VimeoUrlInput'

export default defineType({
  name: 'galleryVideo',
  title: 'Video',
  type: 'object',
  icon: VideoIcon,
  fields: [
    defineField({
      name: 'videoUrl',
      title: 'Video url',
      type: 'url',
      description: 'Paste a Vimeo URL — a preview appears when the ID is valid.',
      components: {input: VimeoUrlInput},
      validation: (Rule) =>
        Rule.required()
          .uri({
            allowRelative: false,
            scheme: ['https', 'http'],
          })
          .custom((value) => {
            if (!value) return true
            const {id, service} = getVideoId(value)
            return id && service === 'vimeo'
              ? true
              : 'Use a Vimeo URL like https://vimeo.com/661763692'
          }),
    }),
    defineField({
      name: 'caption',
      title: 'Caption (Optional)',
      description: 'This field is not used very often.',
      type: 'string',
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      description:
        'Describe the video or poster for screen readers and SEO. Be specific and concise. Avoid starting with "Video of". Do not use quotation marks or angle brackets. Use AI Assist after adding a poster when helpful.',
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!value) return 'You have to fill out the alternative text.'
          const badChars = /["'<>“”‘’]/
          return badChars.test(value)
            ? 'Alt text must not contain quotation marks or angle brackets (" \' “ ” ‘ ’ < >). Please remove them.'
            : true
        }),
    }),
    defineField({
      name: 'poster',
      title: 'Poster Image (Optional)',
      type: 'image',
      options: {hotspot: true},
      description:
        'Thumbnail shown in Studio; uses the Alternative text above. Useful when this is the first gallery item.',
    }),
  ],
  preview: {
    select: {
      alt: 'alt',
      caption: 'caption',
      videoUrl: 'videoUrl',
      media: 'poster',
    },
    prepare({
      alt,
      caption,
      videoUrl,
      media,
    }: {
      alt?: string
      caption?: string
      videoUrl?: string
      media?: unknown
    }) {
      return {
        title: alt || 'Video',
        subtitle: caption || videoUrl || undefined,
        media: media || VideoIcon,
      }
    },
  },
})
