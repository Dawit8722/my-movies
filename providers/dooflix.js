function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  var apiUrl = "https://panel.watchkaroabhi.com/api/3/movie/" + id +
    "/links?api_key=qNhKLJiZVyoKdi9NCQGz8CIGrpUijujE";
  var apiHeaders = {
    "X-Package-Name": "com.king.moja",
    "User-Agent": "dooflix",
    "X-App-Version": "305"
  };

  return fetch(apiUrl, { headers: apiHeaders }).then(function (response) {
    if (!response.ok) {
      throw new Error("DooFlix returned HTTP " + response.status);
    }
    return response.json();
  }).then(function (data) {
    var links = data && Array.isArray(data.links) ? data.links : [];
    return Promise.all(links.map(function (link) {
      if (!link || typeof link.url !== "string") {
        return null;
      }
      return fetch(link.url, {
        method: "GET",
        headers: {
          "Referer": "https://molop.art/",
          "User-Agent": "dooflix"
        },
        redirect: "manual"
      }).then(function (response) {
        var streamUrl = response.headers.get("location") || response.url;
        if (!streamUrl || streamUrl === link.url) {
          return null;
        }
        return {
          url: streamUrl,
          name: "DooFlix",
          title: "DooFlix " + (link.host || "Server"),
          quality: "Auto",
          headers: {
            "Referer": "https://molop.art/",
            "User-Agent": "dooflix"
          }
        };
      }).catch(function () {
        return null;
      });
    }));
  }).then(function (streams) {
    return streams.filter(Boolean);
  }).catch(function () {
    return [];
  });
}

module.exports = {
  getStreams: getStreams
};
