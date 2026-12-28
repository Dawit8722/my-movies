function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  return [{
    name: "VidNest",
    title: "Auto",
    url: "https://vidnest.fun/movie/" + id,
    quality: "1080p",
    behaviorHints: {
      notWebReady: true
    }
  }];
}

module.exports = {
  getStreams: getStreams
};
