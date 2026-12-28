function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  return fetch("https://vixsrc.to/api/movie/" + id, {
    headers: {
      "User-Agent": "Mozilla/5.0"
    }
  }).then(function (response) {
    if (!response.ok) {
      return [];
    }
    return response.json();
  }).then(function (data) {
    if (!data || !data.src) {
      return [];
    }

    return [{
      name: "VixSrc",
      title: "Auto",
      url: "https://vixsrc.to" + data.src,
      quality: "1080p",
      behaviorHints: {
        notWebReady: true
      }
    }];
  }).catch(function () {
    return [];
  });
}

module.exports = {
  getStreams: getStreams
};
