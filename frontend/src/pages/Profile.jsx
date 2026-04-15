function Profile() {

  const savedBooks = [
    {
      title: "Dune",
      note: "Lo dejé pendiente cuando se pone político",
      tag: "Read later",
      color: "#38bdf8"
    },
    {
      title: "Atomic Habits",
      note: "Quiero volver cuando tenga más tiempo",
      tag: "Saved",
      color: "#22c55e"
    },
    {
      title: "1984",
      note: "Demasiado intenso para leer de una",
      tag: "Paused",
      color: "#ef4444"
    }
  ]

  const photos = [
    "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    "https://images.unsplash.com/photo-1512820790803-83ca734da794",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba"
  ]

  return (
    <div>

      {/* HEADER PROFILE */}
      <div style={{ margin: "20px" }}>
        <h1>👤 Tu perfil</h1>
        <p style={{ color: "#c4b5fd" }}>
          Tu espacio, tus historias, tu identidad lectora.
        </p>
      </div>

      {/* USER INFO */}
      <div
        style={{
          margin: "20px",
          padding: "20px",
          borderRadius: "20px",
          background: "#1e293b",
          border: "1px solid rgba(255,255,255,0.1)"
        }}
      >
        <h2>📊 Información</h2>

        <p>👤 Nombre: Andrés Salas</p>
        <p>📅 Unido: Marzo 2026</p>
        <p>👥 Seguidores: 1278</p>
        <p>❤️ Likes totales: 10,942</p>
      </div>

      {/* SAVED FOR LATER */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        📌 Guardaste para leer después
      </h2>

      <div className="books-container">
        {savedBooks.map((book, index) => (
          <div className="book-card" key={index}>
            <div className="tag" style={{ backgroundColor: book.color }}>
              {book.tag}
            </div>

            <div className="book-info">
              <h3>{book.title}</h3>
              <p>{book.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* SOCIAL LINKS */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        🌐 Redes sociales
      </h2>

      <div
        style={{
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
          margin: "20px"
        }}
      >
        <a href="#" style={socialBtn}>📸 Instagram</a>
        <a href="#" style={socialBtn}>🎵 TikTok</a>
        <a href="#" style={socialBtn}>𝕏 X</a>
        <a href="#" style={socialBtn}>💼 LinkedIn</a>
      </div>

      {/* PHOTOS */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        📷 Tus fotos
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
          gap: "10px",
          padding: "20px"
        }}
      >
        {photos.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="user photo"
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "15px",
              border: "1px solid rgba(255,255,255,0.1)"
            }}
          />
        ))}
      </div>

    </div>
  )
}

/* botón redes */
const socialBtn = {
  padding: "10px 15px",
  borderRadius: "12px",
  background: "#1e293b",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "white",
  textDecoration: "none",
  transition: "0.2s",
  cursor: "pointer"
}

export default Profile