function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  var embedUrl = "https://vidlink.pro/embed/movie/" + id;
  var encryptUrl = "https://enc-dec.app/api/enc-vidlink?text=" +
    encodeURIComponent(id);

  return fetch(encryptUrl).then(function (response) {
    if (!response.ok) {
      throw new Error("VidLink encryption returned HTTP " + response.status);
    }
    return response.json();
  }).then(function (encrypted) {
    if (!encrypted || !encrypted.result) {
      throw new Error("VidLink encryption returned no token");
    }

    return fetch(
      "https://vidlink.pro/api/b/movie/" +
      encodeURIComponent(encrypted.result) +
      "?multiLang=0",
      {
        headers: {
          "Accept": "application/json,text/plain,*/*",
          "Accept-Language": "en-US,en;q=0.9",
          "Origin": "https://vidlink.pro",
          "Referer": embedUrl,
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) " +
            "AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 " +
            "Safari/537.36"
        }
      }
    );
  }).then(function (response) {
    if (!response.ok) {
      throw new Error("VidLink returned HTTP " + response.status);
    }
    return response.json();
  }).then(function (data) {
    var stream = data && data.stream;
    if (!stream) {
      return [];
    }

    var streams = [];
    if (stream.playlist) {
      streams.push({
        url: stream.playlist,
        name: "VidLink",
        title: "VidLink Auto",
        headers: {
          "Referer": "https://vidlink.pro/"
        }
      });
    }

    if (stream.qualities && typeof stream.qualities === "object") {
      Object.keys(stream.qualities).forEach(function (quality) {
        var source = stream.qualities[quality];
        if (source && typeof source.url === "string") {
          streams.push({
            url: source.url,
            name: "VidLink",
            title: "VidLink " + quality + "p",
            quality: quality + "p",
            headers: {
              "Referer": "https://vidlink.pro/"
            }
          });
        }
      });
    }

    return streams;
  });
}

module.exports = {
  getStreams: getStreams
};
