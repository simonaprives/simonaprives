import { DocumentIcon, CogIcon, ImagesIcon, VideoIcon, HomeIcon, MarkerIcon, SparklesIcon } from '@sanity/icons'
import {orderableDocumentListDeskItem} from '@sanity/orderable-document-list'
import {contextDocumentTypeName} from '@sanity/assist'

export default function deskStructure(S: any, context: any) {
  return S.list()
    .title('Content')
    .items([
      S.listItem()
        .id('homePage')
        .title('Home')
        .icon(HomeIcon)
        .schemaType('homePage')
        .child(() => S.document().schemaType('homePage').documentId('homePage')),
      S.listItem()
        .id('aboutPage')
        .title('About')
        .icon(DocumentIcon)
        .schemaType('aboutPage')
        .child(() => S.document().schemaType('aboutPage').documentId('aboutPage')),
      S.listItem()
        .id('cv')
        .title('CV')
        .icon(DocumentIcon)
        .schemaType('cv')
        .child(() => S.document().schemaType('cv').documentId('cv')),
      S.listItem()
        .id('biolinks')
        .title('Biolinks')
        .icon(DocumentIcon)
        .schemaType('biolinks')
        .child(() => S.document().schemaType('biolinks').documentId('biolinks')),
      orderableDocumentListDeskItem({
        type: 'artworkExhibits',
        title: 'Exhibits',
        icon: MarkerIcon,
        S,
        context,
      }),
      S.listItem()
        .id('artworksInMotion')
        .title('In Motion')
        .icon(VideoIcon)
        .schemaType('artworksInMotion')
        .child(() =>
          S.document().schemaType('artworksInMotion').documentId('artworksInMotion'),
        ),
      orderableDocumentListDeskItem({
        type: 'artworkOnPaper',
        title: 'On Paper',
        icon: ImagesIcon,
        S,
        context,
      }),
      S.divider(),
      S.listItem()
        .title('Site settings')
        .icon(CogIcon)
        .id('siteSettings')
        .schemaType('siteSettings')
        .child(() => S.document().schemaType('siteSettings').documentId('siteSettings')),
      S.documentTypeListItem('post'),
      S.divider(),
      S.listItem()
        .title('AI Context')
        .icon(SparklesIcon)
        .child(S.documentTypeList(contextDocumentTypeName).title('AI Context')),
    ])
}
