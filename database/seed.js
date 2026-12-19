const API_URL = process.env.MUSIC_API_URL || "http://localhost:3000/api";


const songs = [
  {
    title: "Midnight City",
    artist: "M83",
    album: "Hurry Up, We're Dreaming",
    genre: "Synth-pop",
    durationSeconds: 244,
  },
  {
    title: "Electric Feel",
    artist: "MGMT",
    album: "Oracular Spectacular",
    genre: "Psychedelic pop",
    durationSeconds: 229,
  },
  {
    title: "Tadow",
    artist: "Masego & FKJ",
    album: "Tadow",
    genre: "R&B",
    durationSeconds: 316,
  },
  {
    title: "Innerbloom",
    artist: "Rupert Pope",
    album: "The New Age",
    genre: "Electronic",
    durationSeconds: 257,
  },
  {
    title: "Bloom",
    artist: "The Paper Kites",
    album: "On the Train Ride Home",
    genre: "Indie folk",
    durationSeconds: 207,
  },
];

async function seed() {
  console.log(`Seeding ${songs.length} songs to ${API_URL}...`);

  for (const song of songs) {
    const response = await fetch(`${API_URL}/songs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(song),
    });

    if (!response.ok) {
      const details = await response.text();
      throw new Error(
        `Failed to seed "${song.title}" (${response.status}): ${details}`,
      );
    }

    console.log(`Seeded: ${song.artist} — ${song.title}`);
  }

  console.log("Music API seed completed.");
}

seed().catch((error) => {
  console.error("Music API seed failed:", error.message);
  process.exitCode = 1;
});



