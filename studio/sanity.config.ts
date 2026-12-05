import {createElement} from 'react'
import {defineConfig, type ObjectInputProps} from 'sanity'
import {structureTool} from 'sanity/structure'
import {assist} from '@sanity/assist'
// import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import deskStructure from './deskStructure'
import {media, mediaAssetSource} from 'sanity-plugin-media'
import { DiamondIcon } from '@sanity/icons'
import {dashboardTool, projectInfoWidget, projectUsersWidget} from '@sanity/dashboard'
import {netlifyWidget} from 'sanity-plugin-dashboard-widget-netlify'
import {documentListWidget} from 'sanity-plugin-dashboard-widget-document-list'
import GalleryReadiness, {GALLERY_READINESS_TYPES} from './components/GalleryReadiness'

export default defineConfig({
  name: 'default',
  title: 'Simonas Studio',
  projectId: 'xkgmhl6j',
  dataset: 'production',
  subtitle: 'production',
  icon: DiamondIcon,
  plugins: [
    dashboardTool({
      widgets: [
        netlifyWidget({
          title: 'Site Deployment',
          sites: [
            {
              title: 'Website',
              apiId: 'd2edea43-7501-454f-a676-bf81b21bfe84',
              buildHookId: '697fe021388a2bde75648536',
              name: 'simonaprives',
            }
          ]
        }),
        documentListWidget({
          title: 'Recently Edited',
          order: '_updatedAt desc',
          limit: 10,
          types: ['homePage', 'aboutPage', 'cv', 'biolinks', 'artworkExhibits', 'artworksInMotion', 'artworkOnPaper', 'siteSettings', 'post'],
        }),
        // projectInfoWidget(),
        projectUsersWidget(),
      ]
    }),
    structureTool({
      title: 'Desk',
      structure: (S, context) => deskStructure(S, context)
    }),
    // visionTool(),
    media(),
    assist({
      assist: {
        // Lower temperature = more consistent alt phrasing across runs
        temperature: 0.2,
      },
    }),
  ],
  schema: {
    types: schemaTypes,
  },
  form: {
    // Use the Media plugin browser only — hide the default "Simonas Studio" source
    image: {
      assetSources: () => [mediaAssetSource],
    },
    file: {
      assetSources: () => [mediaAssetSource],
    },
    components: {
      input: (props) => {
        if (
          props.id === 'root' &&
          props.schemaType.type?.name === 'document' &&
          GALLERY_READINESS_TYPES.has(props.schemaType.name)
        ) {
          return createElement(GalleryReadiness, props as ObjectInputProps)
        }
        return props.renderDefault(props)
      },
    },
  },
})
