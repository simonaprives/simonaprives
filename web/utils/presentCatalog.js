const { presentUrl } = require("./workImage");

function vimeoId(url) {
  if (!url) return "";
  var match = String(url).match(/(\d{5,})/);
  return match ? match[1] : "";
}

function imageSlide(image, label) {
  var src = presentUrl(image);
  if (!src) return null;
  return { type: "image", src: src, label: label || "" };
}

function exhibitGallery(doc) {
  if (!doc || !doc.slug) return null;
  var slides = [];
  var hasVideo = false;
  (doc.images || []).forEach(function (item, index) {
    if (!item) return;
    var label = item.alt || item.caption || "Slide " + (index + 1);
    if (item._type === "galleryVideo") {
      var id = vimeoId(item.videoUrl);
      if (id) {
        hasVideo = true;
        slides.push({ type: "video", vimeoId: id, label: label });
      }
      return;
    }
    var slide = imageSlide(item, label);
    if (slide) slides.push(slide);
  });
  if (!slides.length) return null;
  return {
    id: "exhibits/" + doc.slug,
    title: doc.title || doc.slug,
    kind: hasVideo ? "video" : "image",
    href: "/exhibits/" + doc.slug + "/",
    slides: slides,
  };
}

function onPaperGallery(doc) {
  if (!doc || !doc.slug) return null;
  var slides = [];
  (doc.images1 || []).forEach(function (artwork, index) {
    var slide = imageSlide(
      artwork && artwork.mainImage,
      (artwork && (artwork.title || artwork.description)) || "Slide " + (index + 1)
    );
    if (slide) slides.push(slide);
  });
  if (!slides.length) return null;
  return {
    id: "on-paper/" + doc.slug,
    title: doc.title || doc.slug,
    kind: "image",
    href: "/on-paper/" + doc.slug + "/",
    slides: slides,
  };
}

function motionGallery(doc) {
  if (!doc) return null;
  var slides = [];
  (doc.videos || []).forEach(function (video, index) {
    var id = vimeoId(video && video.videoUrl);
    var label =
      (video && (video.alt || video.caption || video.title)) || "Slide " + (index + 1);
    if (id) {
      slides.push({ type: "video", vimeoId: id, label: label });
      return;
    }
    var slide = imageSlide(
      (video && (video.poster || video.mainImage)) || null,
      label
    );
    if (slide) slides.push(slide);
  });
  if (!slides.length) return null;
  return {
    id: "in-motion",
    title: doc.title || "In Motion",
    kind: "video",
    href: "/in-motion/",
    slides: slides,
  };
}

function buildPresentCatalog(exhibits, inMotion, onPaper) {
  var galleries = [];
  (exhibits || []).forEach(function (doc) {
    var gallery = exhibitGallery(doc);
    if (gallery) galleries.push(gallery);
  });
  (Array.isArray(onPaper) ? onPaper : onPaper ? [onPaper] : []).forEach(function (doc) {
    var paper = onPaperGallery(doc);
    if (paper) galleries.push(paper);
  });
  var motion = motionGallery(Array.isArray(inMotion) ? inMotion[0] : inMotion);
  if (motion) galleries.push(motion);
  return JSON.stringify({ galleries: galleries });
}

module.exports = { buildPresentCatalog };
