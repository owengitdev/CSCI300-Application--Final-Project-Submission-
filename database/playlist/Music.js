
export class MusicPlaylist {
    constructor(apiUrl, fetchImpl = fetch) {
    this.apiUrl = apiUrl.replace(/\/$/, "");
    this.fetchImpl = fetchImpl;
}

async request(path, options = {}) {
    const response = await this.fetchImpl(`${this.apiUrl}${path}`, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Music API error: ${response.status}`);
    }

    return response.status === 204 ? null : response.json();
  }

  getPlaylist(id) {
    return this.request(`/playlists/${encodeURIComponent(id)}`);
  }

  createPlaylist(name, trackIds = []) {
    return this.request("/playlists", {
      method: "POST",
      body: JSON.stringify({ name, trackIds }),
    });
  }

  addTrack(playlistId, trackId) {
    return this.request(
      `/playlists/${encodeURIComponent(playlistId)}/tracks`,
      {
        method: "POST",
        body: JSON.stringify({ trackId }),
      },
    );
  }

  removeTrack(playlistId, trackId) {
    return this.request(
      `/playlists/${encodeURIComponent(playlistId)}/tracks/${encodeURIComponent(trackId)}`,
      { method: "DELETE" },
    );
  }

  listPlaylists() {
    return this.request("/playlists");
  }
}

export default MusicPlaylist;
