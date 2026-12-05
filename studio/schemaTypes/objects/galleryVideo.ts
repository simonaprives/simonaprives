import {defineField, defineType} from 'sanity'
import {VideoIcon} from '@sanity/icons'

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
      description: 'Vimeo URL, e.g. https://vimeo.com/661763692',
      validation: (Rule) =>
        Rule.required().uri({
          allowRelative: false,
          scheme: ['https', 'http'],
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
      description: `Important for SEO and accessibility. Avoid special characters like " ' < >.`,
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
