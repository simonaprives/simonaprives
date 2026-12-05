import {defineArrayMember, defineField, defineType} from 'sanity'
import ReadOnlyMainImage from '../components/ReadOnlyMainImage'
import {VideoIcon} from '@sanity/icons'

export default defineType({
  name: 'artworksInMotion',
  title: 'In Motion',
  type: 'document',
  groups: [
    {
      name: 'gallery',
      title: 'Gallery',
    },
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'mainImage',
      readOnly: true,
      description:
        'Read-only. This reflects the first video poster in the Gallery — edit the Gallery to change it.',
      components: {input: ReadOnlyMainImage},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
    defineField({
      name: 'videos',
      title: 'Gallery',
      group: 'gallery',
      icon: VideoIcon,
      type: 'array',
      of: [
        defineArrayMember({
          type: 'galleryVideo',
          title: 'Video',
          icon: VideoIcon,
        }),
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
    },
    prepare({title = 'In Motion', media}: any) {
      return {
        title,
        media,
        subtitle: '/in-motion/',
      }
    },
  },
})
