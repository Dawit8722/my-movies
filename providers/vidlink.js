function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  return [{
    name: "VidFast",
    title: "Auto",
    url: "https://vidfast.pro/movie/" + id + "?autoPlay=true",
    quality: "1080p",
    behaviorHints: {
      notWebReady: true
    }
  }];
}

module.exports = {
  getStreams: getStreams
};
