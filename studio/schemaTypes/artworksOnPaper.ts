import {defineField, defineType} from 'sanity'
import ReadOnlyMainImage from '../components/ReadOnlyMainImage'
import {ImagesIcon} from '@sanity/icons'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export default defineType({
  name: 'artworkOnPaper',
  title: 'On Paper',
  type: 'document',
  groups: [
    {
      name: 'gallery',
      title: 'Gallery',
    },
  ],
  fields: [
    orderRankField({type: 'artworkOnPaper'}),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'mainImage',
      title: 'Main image',
      type: 'mainImage',
      readOnly: true,
      description:
        'Read-only. This field reflects the first image in gallery. This image is primarily used for SEO and social share.',
      components: {input: ReadOnlyMainImage},
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
    defineField({
      name: 'images1',
      title: 'Gallery',
      group: 'gallery',
      icon: ImagesIcon,
      type: 'array',
      of: [
        {
          type: 'artworkOnPaperItem',
          title: 'Artwork',
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'title',
      slug: 'slug',
      media: 'mainImage',
    },
    prepare({title = 'Untitled', slug = {}, media}: any) {
      const path = `/on-paper/${slug?.current || ''}`
      return {
        title,
        subtitle: path,
        media,
      }
    },
  },
  orderings: [orderRankOrdering],
})
