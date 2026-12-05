import {defineArrayMember, defineField, defineType} from 'sanity'
import ReadOnlyMainImage from '../components/ReadOnlyMainImage'
import { ImagesIcon, VideoIcon } from '@sanity/icons'
import {orderRankField, orderRankOrdering} from '@sanity/orderable-document-list'

export default defineType({
  name: 'artworkExhibits',
  title: 'Exhibits',
  type: 'document',
  groups: [
    {
      name: 'gallery',
      title: 'Gallery'
    }
  ],
  fields: [
    // Add the orderRank field required by the orderable-document-list plugin
    orderRankField({ type: 'artworkExhibits' }),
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
        'Read-only. This reflects the first image in the Gallery (or a video poster) — edit the Gallery to change it.',
      components: {input: ReadOnlyMainImage},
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
      name: 'description',
      title: 'Description',
      type: 'string',
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
    }),
    defineField({
      name: 'location',
      title: 'Location',
      type: 'string',
    }),
    defineField({
      name: 'photoCredit',
      title: 'Photo Credit (optional)',
      description: 'Add name of photographer who shot the work',
      type: 'string',
    }),
    defineField({
      name: 'relatedInMotion',
      title: 'Related In Motion (Optional)',
      description: 'Link this exhibit to an In Motion piece',
      type: 'reference',
      to: [{type: 'artworksInMotion'}],
      validation: (Rule) => Rule.optional(),
    }),
    defineField({
      name: 'images',
      title: 'Gallery',
      group: 'gallery',
      icon: ImagesIcon,
      type: 'array',
      of: [
        defineArrayMember({
          type: 'mainImage',
          title: 'Image',
          icon: ImagesIcon,
          // provide an explicit preview for array items so thumbnails and labels render reliably
          preview: {
            select: {
              alt: 'alt',
              caption: 'caption',
              assetRef: 'asset._ref',
            },
            prepare(selection: any) {
              const {alt, caption, assetRef} = selection || {}
              return {
                title: alt || 'Image',
                subtitle: caption || undefined,
                media: assetRef ? ({asset: {_ref: assetRef}} as any) : undefined,
              }
            },
          },
        }),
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
      slug: 'slug',
      media: 'mainImage',
    },
    prepare({title = 'No title', slug = {}, media}: any) {
      const path = `/${slug?.current || ''}`
      return {
        title,
        media,
        subtitle: path,
      }
    },
  },
  // Optional: make the plugin's ordering available to other desks or queries
  orderings: [orderRankOrdering],
})
