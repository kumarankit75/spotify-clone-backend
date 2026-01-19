const db = require("./database");

const songs = [
  {
    title: "Database Song One",
    artist: "Jarvis Artist",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Database Song Two",
    artist: "Jarvis Artist",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
];

songs.forEach((song) => {
  db.run("INSERT INTO songs (title, artist, audio) VALUES (?, ?, ?)", [
    song.title,
    song.artist,
    song.audio,
  ]);
});

console.log("Songs inserted ✅");
