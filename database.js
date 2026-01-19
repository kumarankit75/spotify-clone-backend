// const sqlite3 = require("sqlite3").verbose();

// const db = new sqlite3.Database("./spotify.db", (err) => {
//   if (err) {
//     console.error("Database connection error:", err);
//   } else {
//     console.log("Connected to SQLite database ✅");
//   }
// });

// db.serialize(() => {
//   db.run(`
//     CREATE TABLE IF NOT EXISTS songs (
//       id INTEGER PRIMARY KEY AUTOINCREMENT,
//       title TEXT,
//       artist TEXT,
//       audio TEXT
//     )
//   `);
//   db.run(`
//   CREATE TABLE IF NOT EXISTS playlists (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     name TEXT
//   )
// `);

//   db.run(`
//   CREATE TABLE IF NOT EXISTS playlist_songs (
//     playlist_id INTEGER,
//     song_id INTEGER
//   )
// `);

//   //
//   db.run(`
//   CREATE TABLE IF NOT EXISTS users (
//     id INTEGER PRIMARY KEY AUTOINCREMENT,
//     email TEXT UNIQUE,
//     password TEXT
//   )
// `);

// });

// ALTER TABLE playlists ADD COLUMN user_id INTEGER;


// module.exports = db;



const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./spotify.db");

db.serialize(() => {

  // USERS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT
    )
  `);

  // PLAYLISTS TABLE (original)
  db.run(`
    CREATE TABLE IF NOT EXISTS playlists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT
    )
  `);

  // 👉 ADD user_id COLUMN (THIS LINE)
  db.run(`
    ALTER TABLE playlists ADD COLUMN user_id INTEGER
  `, (err) => {
    // IMPORTANT: ignore error if column already exists
    if (err && !err.message.includes("duplicate")) {
      console.log("ALTER TABLE error:", err.message);
    }
  });

  // SONGS TABLE
  db.run(`
    CREATE TABLE IF NOT EXISTS songs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      artist TEXT,
      audio TEXT
    )
  `);

  // PLAYLIST ↔ SONGS
  db.run(`
    CREATE TABLE IF NOT EXISTS playlist_songs (
      playlist_id INTEGER,
      song_id INTEGER
    )
  `);
});

module.exports = db;
