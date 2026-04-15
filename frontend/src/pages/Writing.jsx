function Writing() {
  const drafts = [
    {
      title: "La ciudad que olvidó su nombre",
      status: "draft",
      note: "Idea base: una ciudad donde los recuerdos se borran cada noche.",
    },
    {
      title: "Cartas a alguien que no existe",
      status: "draft",
      note: "Escribir como si la otra persona fuera real.",
    }
  ]

  const published = [
    {
      title: "El último tren de medianoche",
      status: "published",
      note: "Publicado hace 2 semanas. Mejor recibido: final abierto.",
    },

  ]

  const prompts = [
    "Una persona despierta en un mundo donde los libros predicen el futuro.",
    "Cada vez que alguien miente, aparece una grieta en el cielo.",
    "Un personaje descubre que es parte de una historia que alguien está escribiendo ahora mismo.",
    "La música desaparece del mundo excepto para una sola persona.",
    "Cada emoción tiene un color visible en el aire.",
    "Las sombras comienzan a actuar de forma independiente a sus dueños.",
    "Un mensaje aparece en todos los espejos del mundo al mismo tiempo."
  ]

  return (
    <div>

      {/* HEADER */}
      <div style={{ margin: "20px" }}>
        <h1>✍️ Tu espacio de escritura</h1>
        <p style={{ color: "#c4b5fd" }}>
          Aquí nacen tus ideas, se pierden y vuelven a encontrarse.
        </p>
      </div>

      {/* DRAFTS */}
      <h2 style={{ marginLeft: "20px" }}>📝 Tus borradores</h2>

      <div className="books-container">
        {drafts.map((item, index) => (
          <div className="book-card" key={index}>
            <div className="tag" style={{ backgroundColor: "#a855f7" }}>
              Draft
            </div>

            <div className="book-info">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* PUBLISHED */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        📚 Publicados
      </h2>

      <div className="books-container">
        {published.map((item, index) => (
          <div className="book-card" key={index}>
            <div className="tag" style={{ backgroundColor: "#38bdf8" }}>
              Published
            </div>

            <div className="book-info">
              <h3>{item.title}</h3>
              <p>{item.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* PROMPTS */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        💡 Prompts para creadores
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "15px",
          padding: "20px"
        }}
      >
        {prompts.map((prompt, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "15px",
              borderRadius: "15px",
              border: "1px solid rgba(255,255,255,0.1)",
              cursor: "pointer",
              transition: "0.2s"
            }}
          >
            💭 {prompt}
          </div>
        ))}
      </div>

    </div>
  )
}

export default Writing