function getStreams(tmdbId, mediaType) {
  if (mediaType !== "movie") {
    return [];
  }

  var id = String(tmdbId);
  if (!/^\d+$/.test(id)) {
    return [];
  }

  var servers = [
    "hollymoviehd",
    "primesrc",
    "ophim",
    "flixhq",
    "vidlink",
    "rogflix"
  ];
  var passphrase = "A7kP9mQeXU2BWcD4fRZV+Sg8yN0/M5tLbC1HJQwYe6o=";
  var apiHeaders = {
    "Accept": "*/*",
    "Origin": "https://vidnest.fun",
    "Referer": "https://vidnest.fun/",
    "User-Agent": "Mozilla/5.0 (Linux; Android 6.0; Nexus 5 Build/MRA58N) " +
      "AppleWebKit/537.36 Chrome/143.0.0.0 Mobile Safari/537.36"
  };

  function processResponse(data, server) {
    var sources = [];
    if (data && Array.isArray(data.sources)) {
      sources = data.sources;
    } else if (data && Array.isArray(data.streams)) {
      sources = data.streams;
    } else if (data && typeof data.url === "string") {
      sources = [data];
    } else if (data && typeof data.data === "string") {
      sources = [data];
    }

    return sources.map(function (source) {
      var url = source.file || source.url || source.src || source.link ||
        source.data;
      if (typeof url !== "string" || !/^https?:\/\//.test(url)) {
        return null;
      }
      return {
        url: url,
        name: "VidNest",
        title: "VidNest " + server,
        quality: "Auto",
        headers: source.headers || {
          "Referer": "https://vidnest.fun/"
        }
      };
    }).filter(Boolean);
  }

  function fetchServer(server) {
    var url = "https://first.vidnest.fun/" + server + "/movie/" + id;
    if (server === "flixhq") {
      url += "?server=upcloud";
    }

    return fetch(url, { headers: apiHeaders }).then(function (response) {
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      return response.json();
    }).then(function (data) {
      if (!data || !data.encrypted || !data.data) {
        return processResponse(data, server);
      }
      return fetch("https://aesdec.nuvioapp.space/decrypt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          encryptedData: data.data,
          passphrase: passphrase
        })
      }).then(function (response) {
        if (!response.ok) {
          throw new Error("Decryption HTTP " + response.status);
        }
        return response.json();
      }).then(function (decrypted) {
        return processResponse(JSON.parse(decrypted.decrypted), server);
      });
    }).catch(function () {
      return [];
    });
  }

  return Promise.all(servers.map(fetchServer)).then(function (groups) {
    var streams = [];
    var seen = {};
    groups.forEach(function (group) {
      group.forEach(function (stream) {
        if (!seen[stream.url]) {
          seen[stream.url] = true;
          streams.push(stream);
        }
      });
    });
    return streams;
  });
}

module.exports = {
  getStreams: getStreams
};
