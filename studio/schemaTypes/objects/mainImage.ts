import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'mainImage',
  type: 'image',
  title: 'Image',
  options: {
    hotspot: true,
    aiAssist: {
      // Adds "Generate image description" on the alt field from the image asset
      imageDescriptionField: 'alt',
    },
  },
  fields: [
    defineField({
      name: 'caption',
      type: 'string',
      title: 'Caption (Optional)',
      description: 'This field is not used very often.',
    }),
    defineField({
      name: 'alt',
      type: 'string',
      title: 'Alternative text',
      description:
        'Describe the image for screen readers and SEO. Be specific and concise. Avoid starting with "Image of" or "Photo of". Do not use quotation marks or angle brackets.',
      validation: (Rule) =>
        Rule.required().custom((value) => {
          if (!value) return 'You have to fill out the alternative text.'
          const badChars = /["'<>“”‘’]/
          return badChars.test(value)
            ? 'Alt text must not contain quotation marks or angle brackets (" \' “ ” ‘ ’ < >). Please remove them.'
            : true
        }),
    }),
  ],
  preview: {
    select: {
      alt: 'alt',
      caption: 'caption',
      asset: 'asset',
    },
    prepare(selection: {alt?: string; caption?: string; asset?: unknown}) {
      const {alt, caption, asset} = selection || {}
      return {
        title: alt || 'Image',
        subtitle: caption || undefined,
        media: asset as any,
      }
    },
  },
})
