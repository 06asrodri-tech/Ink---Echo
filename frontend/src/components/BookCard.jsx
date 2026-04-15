function BookCard({ title, author, review, song, image, tag, color }) {
  return (
    <div className="book-card">

      <div className="tag" style={{ backgroundColor: color }}>
        {tag}
      </div>
<img
  src={image}
  alt="cover"
  className="book-img"
  loading="lazy"
  onError={(e) => {
    e.target.src = "https://picsum.photos/200/300"
  }}
/>
      <div className="book-info">
        <h3>{title}</h3>
        <span className="author">{author}</span>

        <p className="review">{review}</p>

        <div className="song">
          🎵 {song}
        </div>
      </div>

    </div>
  )
}

export default BookCard