import logo from "../public/Logo1.jpg"
import BookCard from "./components/BookCard"
import "./App.css"
import { Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Library from "./pages/Library"
import Writing from "./pages/Writing"
import Playlists from "./pages/Playlists"
import Profile from "./pages/Profile"
import { Link } from "react-router-dom"


function App() {
  const books = [
  {
    title: "The Night Circus",
    author: "Erin Morgenstern",
    review: "Un libro mágico que te envuelve completamente.",
    song: "Enchanted - Taylor Swift",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/AO3_logo.svg",
    tag: "Romance",
    color: "#f472b6"
  },
  {
    title: "Dream Protocol",
    author: "A. Nova",
    review: "Ciencia ficción con emociones intensas.",
    song: "Midnight City - M83",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/AO3_logo.svg",
    tag: "Sci-Fi",
    color: "#38bdf8"
  },
  {
    title: "Metal Heart",
    author: "K. Cypher",
    review: "Una historia fría pero profundamente humana.",
    song: "Time - Hans Zimmer",
    image: "https://upload.wikimedia.org/wikipedia/commons/8/8a/AO3_logo.svg",
    tag: "Cyborg",
    color: "#4ade80"
  }
]
  return (
    <div className="app">

   <nav className="navbar">
  <div className="nav-left">
  <Link to="/" className="logo-link">
    <img src="/Logo1.jpg" alt="logo" className="logo-img" />
    <h1 className="logo-text">Ink & Echo</h1>
  </Link>
</div>

  <div className="nav-right">
 <div className="nav-links">
<Link to="/">Inicio</Link>
<Link to="/library">Library</Link>
<Link to="/writing">Writing</Link>
<Link to="/profile">Mi Perfil</Link>
</div>

    <div className="profile">
      <img src="https://i.pravatar.cc/40" alt="profile" />
    </div>
  </div>
</nav>
      <div className="layout">
        
       <aside className="sidebar">
  <ul>
 <li><Link to="/library">📚 Library</Link></li>
<li><Link to="/writing">✍️ Writing</Link></li>
<li><Link to="/playlists">🎧 Playlists</Link></li>
<li><Link to="/profile">👤 Profile</Link></li>
  </ul>
</aside>

    <main className="content">
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/library" element={<Library />} />
  <Route path="/writing" element={<Writing />} />
  <Route path="/playlists" element={<Playlists />} />
  <Route path="/profile" element={<Profile />} />
</Routes>
</main>

      </div>
<footer className="footer">
  <div className="footer-content">

    <div className="footer-left">
      <img src={logo} alt="logo" className="logo-img" />
      <span>Ink & Echo</span>
    </div>

    <div className="footer-center">
      <p>Read it. Feel it. Hear it.</p>
    </div>

    <div className="footer-right">
      <span>About</span>
      <span>Contact</span>
      <span>Privacy</span>
    </div>

  </div>
</footer>

    </div>
  )
}

export default App