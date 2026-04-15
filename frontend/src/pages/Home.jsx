import BookCard from "../components/BookCard"

function Home() {
  const books = [
  {
    title: "The Night Circus",
    author: "Erin Morgenstern",
    review: "Un libro mágico que te envuelve completamente.",
    song: "Enchanted - Taylor Swift",
    image: "https://covers.openlibrary.org/b/id/10594758-M.jpg",
    tag: "Romance",
    color: "#f472b6"
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    review: "Un universo político y épico en el desierto.",
    song: "Time - Hans Zimmer",
    image: "https://covers.openlibrary.org/b/id/8108691-M.jpg",
    tag: "Sci-Fi",
    color: "#38bdf8"
  },
  {
    title: "1984",
    author: "George Orwell",
    review: "Una distopía sobre control y vigilancia.",
    song: "Animal - Neon Trees",
    image: "https://covers.openlibrary.org/b/id/7222246-M.jpg",
    tag: "Dystopia",
    color: "#ef4444"
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    review: "Una aventura clásica en la Tierra Media.",
    song: "Concerning Hobbits - LOTR OST",
    image: "https://covers.openlibrary.org/b/id/6979861-M.jpg",
    tag: "Fantasy",
    color: "#22c55e"
  },
  {
    title: "It",
    author: "Stephen King",
    review: "Un terror psicológico inolvidable.",
    song: "After Dark - Mr. Kitty",
    image: "https://covers.openlibrary.org/b/id/7222276-M.jpg",
    tag: "Horror",
    color: "#a855f7"
  },
  {
    title: "Pride and Prejudice",
    author: "Jane Austen",
    review: "Romance clásico lleno de ironía social.",
    song: "Love Story - Taylor Swift",
    image: "https://covers.openlibrary.org/b/id/8091016-M.jpg",
    tag: "Classic",
    color: "#f59e0b"
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    review: "Pequeños hábitos que cambian tu vida.",
    song: "Unstoppable - Sia",
    image: "https://covers.openlibrary.org/b/id/10453049-M.jpg",
    tag: "Self-growth",
    color: "#3b82f6"
  }
]

  return (
    <div>
      {/* HERO / INTRO */}
      <div style={{ margin: "20px" }}>
        <h1>Ink & Echo</h1>
        <p style={{ color: "#c4b5fd" }}>
         Todas las historias tienen un sentimiento, y todo sentimiento se puede representar con una canción. En Ink & Echo, cada libro es una experiencia sensorial completa: no solo lees, sino que también escuchas la banda sonora perfecta para cada historia. Descubre tu próxima lectura a través de su música y déjate llevar por la magia de las palabras y los sonidos.
        </p>
      </div>

      {/* GRID DE LIBROS */}
      <div className="books-container">
        {books.map((book, index) => (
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

export default Home