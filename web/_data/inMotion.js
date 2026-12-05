const groq = require('groq')
const client = require('../utils/sanityClient')
const { workImageUrls } = require('../utils/workImage')

module.exports = async function() {
  const query = groq`*[_type == "artworksInMotion" && _id in ["artworksInMotion", "drafts.artworksInMotion"]][0]{
    title,
    description,
    mainImage,
    "imageWidth": mainImage.asset->metadata.dimensions.width,
    "imageHeight": mainImage.asset->metadata.dimensions.height,
    videos[]{
      _key,
      _type,
      videoUrl,
      alt,
      caption,
      poster
    }
  }`

  const doc = await client.fetch(query).catch(err => { console.error(err); return null })
  if (!doc) {
    // Fallback: any remaining In Motion doc while content is consolidated
    const fallback = await client.fetch(groq`*[_type == "artworksInMotion"][0]{
      title,
      description,
      mainImage,
      "imageWidth": mainImage.asset->metadata.dimensions.width,
      "imageHeight": mainImage.asset->metadata.dimensions.height,
      videos[]{
        _key,
        _type,
        videoUrl,
        alt,
        caption,
        poster,
        title,
        mainImage
      }
    }`).catch(() => null)
    if (!fallback) return {}
    return Object.assign({}, fallback, workImageUrls(fallback.mainImage))
  }

  return Object.assign({}, doc, workImageUrls(doc.mainImage))
}
