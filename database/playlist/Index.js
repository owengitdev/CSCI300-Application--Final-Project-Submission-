const MUSIC_API_URL = "https://itunes.apple.com/search";

/**
 * In order to Search the iTunes Music API.
 *
 * @param {string} term Search text, such as a song or artist name.
 * @param {Object} options Optional search settings.
 * @param {number} options.limit Maximum number of results (1-200).
 * @param {string} options.country Two-letter country code.
 * @returns {Promise<Array>} Matching music tracks.
 */


async function searchMusic(term, options = {}) {
  const query = typeof term === "string" ? term.trim() : "";

  if (!query) {
    throw new TypeError("A search term is required.");
  }

  const limit = Math.min(200, Math.max(1, Number(options.limit) || 25));
  const country = /^[a-z]{2}$/i.test(options.country || "")
    ? options.country.toLowerCase()
    : "us";

  const params = new URLSearchParams({
    term: query,
    media: "music",
    entity: "song",
    limit: String(limit),
    country,
  });

  const response = await fetch(`${MUSIC_API_URL}?${params}`);

  if (!response.ok) {
    throw new Error(`Music API request failed (${response.status})`);
  }

  const data = await response.json();

  return (data.results || []).map((track) => ({
    id: track.trackId,
    title: track.trackName,
    artist: track.artistName,
    album: track.collectionName,
    artwork: track.artworkUrl100,
    previewUrl: track.previewUrl,
    trackUrl: track.trackViewUrl,
  }));
}

module.exports = { searchMusic };