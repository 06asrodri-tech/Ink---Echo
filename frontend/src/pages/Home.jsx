import { useEffect, useState } from "react"
import BookCard from "../components/BookCard"

function Home() {
  const [books, setBooks] = useState([])

useEffect(() => {
  fetch("http://localhost:3001/books")
    .then(res => res.json())
    .then(data => {
      console.log("DATA:", data)
      setBooks(data)
    })
    .catch(err => console.log("ERROR:", err))
}, [])

  return (
    <div>
      <h1>Ink & Echo</h1>

      <div className="books-container">
        {books.map((book) => (
  <BookCard
    key={book.id}   // 🔥 ESTO ES CLAVE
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