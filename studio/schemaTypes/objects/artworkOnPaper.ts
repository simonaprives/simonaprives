import {defineField, defineType} from 'sanity'
import {SparkleIcon} from '@sanity/icons'

export default defineType({
  name: 'artworkOnPaperItem',
  type: 'object',
  title: 'Artwork On Paper (item)',
  icon: SparkleIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'mainImage',
      title: 'Image',
      type: 'mainImage',
      options: {hotspot: true},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'dimensions',
      title: 'Dimensions',
      type: 'string',
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'dimensions',
      media: 'mainImage',
    },
    prepare(selection: {title?: string; subtitle?: string; media?: unknown}) {
      const {title, subtitle, media} = selection || {}
      return {
        title: title || 'Untitled artwork',
        subtitle: subtitle || undefined,
        media: media || undefined,
      }
    },
  },
})
