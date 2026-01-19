// // const express = require("express");

// // const cors = require("cors");
// // // const songs = require("./songs");
// // const db = require("./database");

// // const app = express();

// // app.use(express.json());
// // app.use(cors());
// // app.use(express.json());

// // app.get("/", (req, res) => {
// //   res.send("Backend is running 🎧");
// // });

// // // app.get("/songs", (req, res) => {
// // //   res.json(songs);
// // // });

// // app.get("/songs", (req, res) => {
// //   db.all("SELECT * FROM songs", [], (err, rows) => {
// //     if (err) {
// //       res.status(500).json({ error: err.message });
// //     } else {
// //       res.json(rows);
// //     }
// //   });
// // });
// // //
// // app.get("/songs", (req, res) => {
// //   console.log("Songs API hit");
// //   db.all("SELECT * FROM songs", [], (err, rows) => {
// //     res.json(rows);
// //   });
// // });

// // //
// // app.post("/songs", (req, res) => {
// //   const { title, artist, audio } = req.body;

// //   if (!title || !artist || !audio) {
// //     return res.status(400).json({ error: "All fields required" });
// //   }

// //   //
// //   app.post("/playlists", (req, res) => {
// //     const { name } = req.body;

// //     if (!name) {
// //       return res.status(400).json({ error: "Playlist name required" });
// //     }

// //     db.run("INSERT INTO playlists (name) VALUES (?)", [name], function (err) {
// //       if (err) {
// //         res.status(500).json({ error: err.message });
// //       } else {
// //         res.json({ id: this.lastID, name });
// //       }
// //     });
// //   });

// //   // app.post("/playlists/:playlistId/songs", (req, res) => {

// //   db.run(
// //     "INSERT INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)",
// //     [playlistId, songId],

// //     function (err) {
// //       if (err) {
// //         res.status(500).json({ error: err.message });
// //       } else {
// //         res.json({ success: true });
// //       }
// //     }
// //   );
// // });

// // db.run(
// //   "INSERT INTO songs (title, artist, audio) VALUES (?, ?, ?)",
// //   [title, artist, audio],
// //   function (err) {
// //     if (err) {
// //       res.status(500).json({ error: err.message });
// //     } else {
// //       res.json({
// //         id: this.lastID,
// //         title,
// //         artist,
// //         audio,
// //       });
// //     }
// //   }
// // );
// // // });

// // const PORT = 5000;
// // app.listen(PORT, () => {
// //   console.log("Server running on port 5000");
// // });

// const express = require("express");
// const cors = require("cors");
// const db = require("./database");
// const bcrypt = require("bcrypt");
// const jwt = require("jsonwebtoken");
// const JWT_SECRET = "supersecretkey"; // move to env later

// const app = express();

// /* =====================
//    MIDDLEWARE
// ===================== */
// app.use(cors());
// app.use(express.json());

// /* =====================
//    ROOT TEST ROUTE
// ===================== */
// app.get("/", (req, res) => {
//   res.send("Backend is running 🎧");
// });

// /* =====================
//    SONGS APIs
// ===================== */

// // GET all songs
// app.get("/songs", (req, res) => {
//   db.all("SELECT * FROM songs", [], (err, rows) => {
//     if (err) {
//       res.status(500).json({ error: err.message });
//     } else {
//       res.json(rows);
//     }
//   });
// });

// // ADD new song
// app.post("/songs", (req, res) => {
//   const { title, artist, audio } = req.body;

//   if (!title || !artist || !audio) {
//     return res.status(400).json({ error: "All fields are required" });
//   }

//   db.run(
//     "INSERT INTO songs (title, artist, audio) VALUES (?, ?, ?)",
//     [title, artist, audio],
//     function (err) {
//       if (err) {
//         res.status(500).json({ error: err.message });
//       } else {
//         res.json({
//           id: this.lastID,
//           title,
//           artist,
//           audio,
//         });
//       }
//     }
//   );
// });

// /* =====================
//    PLAYLIST APIs
// ===================== */

// // CREATE playlist
// app.post("/playlists", (req, res) => {
//   const { name } = req.body;

//   if (!name) {
//     return res.status(400).json({ error: "Playlist name required" });
//   }

//   db.run("INSERT INTO playlists (name) VALUES (?)", [name], function (err) {
//     if (err) {
//       res.status(500).json({ error: err.message });
//     } else {
//       res.json({
//         id: this.lastID,
//         name,
//       });
//     }
//   });
// });

// // ADD song to playlist
// app.post("/playlists/:playlistId/songs", (req, res) => {
//   const { playlistId } = req.params;
//   const { songId } = req.body;

//   if (!songId) {
//     return res.status(400).json({ error: "Song ID required" });
//   }

//   db.run(
//     "INSERT INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)",
//     [playlistId, songId],
//     function (err) {
//       if (err) {
//         res.status(500).json({ error: err.message });
//       } else {
//         res.json({ success: true });
//       }
//     }
//   );
// });

// //
// // GET all playlists
// app.get("/playlists", (req, res) => {
//   db.all("SELECT * FROM playlists", [], (err, rows) => {
//     if (err) {
//       res.status(500).json({ error: err.message });
//     } else {
//       res.json(rows);
//     }
//   });
// });

// //
// // GET songs of a playlist
// app.get("/playlists/:playlistId/songs", (req, res) => {
//   const { playlistId } = req.params;

//   const sql = `
//     SELECT songs.*
//     FROM songs
//     JOIN playlist_songs
//       ON songs.id = playlist_songs.song_id
//     WHERE playlist_songs.playlist_id = ?
//   `;

//   db.all(sql, [playlistId], (err, rows) => {
//     if (err) {
//       res.status(500).json({ error: err.message });
//     } else {
//       res.json(rows);
//     }
//   });
// });

// /* =====================
//    SERVER START
// ===================== */
// const PORT = 5000;

// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

// //

// app.post("/auth/signup", async (req, res) => {
//   const { email, password } = req.body;
//   if (!email || !password)
//     return res.status(400).json({ error: "Missing fields" });

//   const hash = await bcrypt.hash(password, 10);

//   db.run(
//     "INSERT INTO users (email, password) VALUES (?, ?)",
//     [email, hash],
//     function (err) {
//       if (err) {
//         return res.status(400).json({ error: "User exists" });
//       }

//       const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET, {
//         expiresIn: "7d",
//       });

//       res.json({ token, user: { id: this.lastID, email } });
//     }
//   );
// });

// //
// app.post("/auth/login", (req, res) => {
//   const { email, password } = req.body;

//   db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
//     if (!user) {
//       return res.status(401).json({ error: "Invalid credentials" });
//     }

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) {
//       return res.status(401).json({ error: "Invalid credentials" });
//     }

//     const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     res.json({
//       token,
//       user: { id: user.id, email: user.email },
//     });
//   });
// });

const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("./database");

const app = express();
// const PORT = 5000;
const PORT = process.env.PORT || 5000;
const JWT_SECRET = "supersecretkey"; // later move to env

app.use(cors());
app.use(express.json());

/* =========================
   AUTH MIDDLEWARE
========================= */
const auth = (req, res, next) => {
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: "No token" });

  try {
    const token = header.split(" ")[1];
    const user = jwt.verify(token, JWT_SECRET);
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
};

/* =========================
   AUTH ROUTES
========================= */
app.post("/auth/signup", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ error: "Missing fields" });

  const hash = await bcrypt.hash(password, 10);

  db.run(
    "INSERT INTO users (email, password) VALUES (?, ?)",
    [email, hash],
    function (err) {
      if (err) return res.status(400).json({ error: "User exists" });

      const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET, {
        expiresIn: "7d",
      });

      res.json({ token, user: { id: this.lastID, email } });
    }
  );
});

app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;

  db.get("SELECT * FROM users WHERE email = ?", [email], async (err, user) => {
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ token, user: { id: user.id, email: user.email } });
  });
});

/* =========================
   SONGS
========================= */
app.get("/songs", (req, res) => {
  db.all("SELECT * FROM songs", [], (err, rows) => {
    res.json(rows || []);
  });
});

/* =========================
   PLAYLISTS (USER OWNED)
========================= */
app.post("/playlists", auth, (req, res) => {
  const { name } = req.body;

  db.run(
    "INSERT INTO playlists (name, user_id) VALUES (?, ?)",
    [name, req.user.id],
    function () {
      res.json({ id: this.lastID, name });
    }
  );
});

app.get("/playlists", auth, (req, res) => {
  db.all(
    "SELECT * FROM playlists WHERE user_id = ?",
    [req.user.id],
    (err, rows) => {
      res.json(rows || []);
    }
  );
});

app.post("/playlists/:id/songs", auth, (req, res) => {
  const { songId } = req.body;

  db.run(
    "INSERT INTO playlist_songs (playlist_id, song_id) VALUES (?, ?)",
    [req.params.id, songId],
    () => res.json({ success: true })
  );
});

app.get("/playlists/:id/songs", auth, (req, res) => {
  const sql = `
    SELECT songs.*
    FROM songs
    JOIN playlist_songs ON songs.id = playlist_songs.song_id
    WHERE playlist_songs.playlist_id = ?
  `;

  db.all(sql, [req.params.id], (err, rows) => {
    res.json(rows || []);
  });
});
//
app.delete("/playlists/:playlistId/songs/:songId", auth, (req, res) => {
  db.run(
    "DELETE FROM playlist_songs WHERE playlist_id = ? AND song_id = ?",
    [req.params.playlistId, req.params.songId],
    () => res.json({ success: true })
  );
});
//

/* =========================
   ROOT
========================= */
app.get("/", (req, res) => {
  res.send("Backend running 🎧");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
