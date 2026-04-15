import BookCard from "../components/BookCard"

function Library() {
  const historyBooks = [
    {
      title: "The Night Circus",
      author: "Erin Morgenstern",
      note: "Página 223 me hizo llorar mares.",
      status: "liked",
      song: "Enchanted - Taylor Swift",
      image: "https://covers.openlibrary.org/b/id/10594758-M.jpg",
      tag: "Liked",
      color: "#f472b6"
    },
    {
      title: "Dune",
      author: "Frank Herbert",
      note: "Me quedé pensando en el desierto por días.",
      status: "read later",
      song: "Time - Hans Zimmer",
      image: "https://covers.openlibrary.org/b/id/8108691-M.jpg",
      tag: "Read later",
      color: "#38bdf8"
    },
    {
      title: "1984",
      author: "George Orwell",
      note: "No sé si estoy paranoico o el libro tiene razón.",
      status: "commented",
      song: "Animal - Neon Trees",
      image: "https://covers.openlibrary.org/b/id/7222246-M.jpg",
      tag: "Commented",
      color: "#ef4444"
    }
  ]

  const statsBooks = [
    {
      title: "The Hobbit",
      author: "J.R.R. Tolkien",
      review: "Libro más re-leído en tu lista.",
      song: "Concerning Hobbits",
      image: "https://covers.openlibrary.org/b/id/6979861-M.jpg",
      tag: "87% likes",
      color: "#22c55e"
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      review: "El más guardado para leer después.",
      song: "Unstoppable - Sia",
      image: "https://covers.openlibrary.org/b/id/10453049-M.jpg",
      tag: "Most saved",
      color: "#3b82f6"
    }
  ]

  return (
    <div>

      {/* HEADER */}
      <div style={{ margin: "20px" }}>
        <h1>📚 Ya has pasado por aquí…</h1>
        <p style={{ color: "#c4b5fd" }}>
          Esto es lo que has leído, sentido y guardado.
        </p>
      </div>

      {/* HISTORIAL */}
      <h2 style={{ marginLeft: "20px" }}>🧠 Tu actividad</h2>

      <div className="books-container">
        {historyBooks.map((book, index) => (
          <BookCard
            key={index}
            title={book.title}
            author={book.author}
            review={book.note}
            song={book.song}
            image={book.image}
            tag={book.tag}
            color={book.color}
          />
        ))}
      </div>

      {/* STATS */}
      <h2 style={{ marginLeft: "20px", marginTop: "40px" }}>
        📊 Tus libros destacados
      </h2>

      <div className="books-container">
        {statsBooks.map((book, index) => (
          <BookCard
            key={index}
            title={book.title}
            author={book.author}
            review={book.review}
            song={book.song}
            image={book.image}
            tag={book.tag}
            color={book.color}
          />
        ))}
      </div>

    </div>
  )
}

export default Library