function Playlists() {
  const communityPlaylists = [
    {
      title: "Para leer romance",
      desc: "Historias suaves, finales lentos y corazones rotos.",
      mood: "💗"
    },
    {
      title: "Noches de terror",
      desc: "Cuando no deberías apagar la luz.",
      mood: "👻"
    },
    {
      title: "Suspenso en el tren",
      desc: "Miradas sospechosas y finales inesperados.",
      mood: "🚆"
    },
    {
      title: "Noches de insomnio",
      desc: "Pensamientos largos y páginas infinitas.",
      mood: "🌙"
    },
    {
      title: "Ciencia ficción emocional",
      desc: "El futuro duele un poco más de lo esperado.",
      mood: "🪐"
    },
    {
      title: "Fantasy escape",
      desc: "Cuando necesitas irte de este mundo.",
      mood: "🐉"
    }
  ]

  const yourTopSongs = [
    "Enchanted - Taylor Swift",
    "Time - Hans Zimmer",
    "Midnight City - M83",
    "After Dark - Mr. Kitty",
    "Unstoppable - Sia",
    "The Night We Met - Lord Huron"
  ]

  return (
    <div>

      {/* HEADER */}
      <div style={{ margin: "20px" }}>
        <h1>🎧 Playlists & Vibes</h1>
        <p style={{ color: "#c4b5fd" }}>
          Cada historia tiene su propia música.
        </p>
      </div>

      {/* COMMUNITY PLAYLISTS */}
      <h2 style={{ marginLeft: "20px" }}>
        🌍 Playlist de la comunidad
      </h2>

      <div className="books-container">
        {communityPlaylists.map((item, index) => (
          <div className="book-card" key={index}>
            <div className="tag" style={{ backgroundColor: "#a855f7" }}>
              {item.mood}
            </div>

            <div className="book-info">
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* TOP SONGS */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        🎶 Tus canciones más reproducidas
      </h2>

      <div className="books-container">
        {yourTopSongs.map((song, index) => (
          <div className="book-card" key={index}>
            <div className="tag" style={{ backgroundColor: "#38bdf8" }}>
              Top
            </div>

            <div className="book-info">
              <h3>{song}</h3>
              <p>Asociada a tus lecturas recientes</p>
            </div>
          </div>
        ))}
      </div>

      {/* CONNECT SPOTIFY */}
      <div
        style={{
          margin: "40px 20px",
          padding: "30px",
          borderRadius: "20px",
          background: "linear-gradient(90deg, #1a1235, #2a1f4f)",
          border: "1px solid rgba(255,255,255,0.1)",
          textAlign: "center",
          boxShadow: "0 0 15px rgba(168, 85, 247, 0.25)"
        }}
      >
        <h1 style={{ fontSize: "28px" }}>
          🎧 Conecta tu Spotify o YouTube Music
        </h1>

        <p style={{ color: "#c4b5fd", marginTop: "10px" }}>
          Dale personalidad a tus lecturas con tu música real.
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            borderRadius: "12px",
            border: "none",
            background: "#38bdf8",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Conectar música
        </button>
      </div>

    </div>
  )
}

export default Playlists