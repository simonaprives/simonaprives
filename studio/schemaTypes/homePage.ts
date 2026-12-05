import {defineField, defineType} from 'sanity'
import getVideoId from 'get-video-id'
import VimeoUrlInput from '../components/VimeoUrlInput'

export default defineType({
  name: 'homePage',
  title: 'Home',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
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
      name: 'videoUrl',
      title: 'Video url',
      type: 'url',
      description: 'Paste a Vimeo URL — a preview appears when the ID is valid.',
      components: {input: VimeoUrlInput},
      validation: (Rule) =>
        Rule.uri({
          allowRelative: false,
          scheme: ['https', 'http'],
        }).custom((value) => {
          if (!value) return true
          const {id, service} = getVideoId(value)
          return id && service === 'vimeo'
            ? true
            : 'Use a Vimeo URL like https://vimeo.com/661763692'
        }),
    }),
    defineField({
      name: 'mainImage',
      type: 'mainImage',
      title: 'Poster Image',
      description: 'Add a photo that displays in social sharing preview and a placeholder if the video has not yet loaded.'
    }),
  ],
})
