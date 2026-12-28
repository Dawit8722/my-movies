function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  var pageUrl = "https://vixsrc.to/movie/" + id;
  return fetch(pageUrl, {
    headers: {
      "Accept": "text/html,application/xhtml+xml",
      "Referer": "https://vixsrc.to/",
      "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) " +
        "AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36"
    }
  }).then(function (response) {
    if (!response.ok) {
      throw new Error("VixSrc returned HTTP " + response.status);
    }
    return response.text();
  }).then(function (html) {
    var playlistUrl = null;
    var urlMatch = html.match(/url:\s*['"]([^'"]+)['"]/);
    var tokenMatch = html.match(/['"]?token['"]?\s*:\s*['"]([^'"]+)['"]/);
    var expiresMatch = html.match(/['"]?expires['"]?\s*:\s*['"]([^'"]+)['"]/);

    if (urlMatch && tokenMatch && expiresMatch) {
      var separator = urlMatch[1].indexOf("?b=1") !== -1 ? "&" : "?";
      playlistUrl = urlMatch[1] + separator +
        "token=" + encodeURIComponent(tokenMatch[1]) +
        "&expires=" + encodeURIComponent(expiresMatch[1]) +
        "&h=1&lang=en";
    }

    if (!playlistUrl) {
      var directMatch = html.match(
        /(https?:\/\/[^'"\s]+\.m3u8[^'"\s]*)/
      );
      if (directMatch) {
        playlistUrl = directMatch[1];
      }
    }

    if (!playlistUrl) {
      return [];
    }

    return [{
      url: playlistUrl,
      name: "VixSrc",
      title: "VixSrc Auto",
      quality: "Auto",
      headers: {
        "Referer": "https://vixsrc.to/",
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) " +
          "AppleWebKit/537.36"
      }
    }];
  }).catch(function () {
    return [];
  });
}

module.exports = {
  getStreams: getStreams
};
