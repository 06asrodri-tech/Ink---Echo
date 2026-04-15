const express = require("express")
const cors = require("cors")

const app = express()
const PORT = 3001

app.use(cors())
app.use(express.json())

// DATA
let books = [
  {
    id: 1,
    title: "The Night Circus",
    author: "Erin Morgenstern",
    review: "Un libro mágico que te envuelve completamente.",
    song: "Enchanted - Taylor Swift",
    image: "https://picsum.photos/200/300?random=1",
    tag: "Romance",
    color: "#f472b6",
    likes: 120
  },
  {
    id: 2,
    title: "Dune",
    author: "Frank Herbert",
    review: "Política, poder y destino en otro planeta.",
    song: "Time - Hans Zimmer",
    image: "https://picsum.photos/200/300?random=2",
    tag: "Sci-Fi",
    color: "#38bdf8",
    likes: 98
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    review: "Una historia que te hace cuestionar todo.",
    song: "Everybody Wants to Rule the World",
    image: "https://picsum.photos/200/300?random=3",
    tag: "Distopía",
    color: "#f87171",
    likes: 150
  },
  {
    id: 4,
    title: "A Court of Thorns and Roses",
    author: "Sarah J. Maas",
    review: "Romance, magia y decisiones peligrosas.",
    song: "Love Story - Taylor Swift",
    image: "https://picsum.photos/200/300?random=4",
    tag: "Fantasy",
    color: "#a78bfa",
    likes: 200
  },
  {
    id: 5,
    title: "The Silent Patient",
    author: "Alex Michaelides",
    review: "Un misterio que no te suelta.",
    song: "Control - Halsey",
    image: "https://picsum.photos/200/300?random=5",
    tag: "Thriller",
    color: "#facc15",
    likes: 87
  },
  {
    id: 6,
    title: "It Ends With Us",
    author: "Colleen Hoover",
    review: "Emocionalmente devastador.",
    song: "All Too Well - Taylor Swift",
    image: "https://picsum.photos/200/300?random=6",
    tag: "Drama",
    color: "#fb7185",
    likes: 210
  },
  {
    id: 7,
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    review: "Una aventura clásica que nunca falla.",
    song: "Concerning Hobbits - Howard Shore",
    image: "https://picsum.photos/200/300?random=7",
    tag: "Adventure",
    color: "#4ade80",
    likes: 300
  }
]

// ROUTES
app.get("/", (req, res) => {
  res.send("Backend de Ink & Echo funcionando 🚀")
})

app.get("/books", (req, res) => {
  res.json(books)
})

app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id))
  res.json(book)
})

// START SERVER
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})