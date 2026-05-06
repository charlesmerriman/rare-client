import { useEffect, useRef, useState } from "react"
import { Link, useNavigate, useSearchParams } from "react-router-dom"
import { searchPosts } from "../../managers/PostManager"

export const PostSearch = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [posts, setPosts] = useState([])
  const query = searchParams.get("q") || ""
  const author = searchParams.get("author") || ""

  const queryRef = useRef(null)
  const authorRef = useRef(null)

  useEffect(() => {
    if (queryRef.current) queryRef.current.value = query
    if (authorRef.current) authorRef.current.value = author
  }, [query, author])

  useEffect(() => {
    if (query || author) {
      searchPosts(query, author).then(setPosts)
    } else {
      setPosts([])
    }
  }, [query, author])

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = queryRef.current?.value.trim() || ""
    const a = authorRef.current?.value.trim() || ""
    const params = new URLSearchParams()
    if (q) params.set("q", q)
    if (a) params.set("author", a)
    navigate(`/posts/search?${params}`)
  }

  const headingParts = []
  if (query) headingParts.push(`"${query}"`)
  if (author) headingParts.push(`by "${author}"`)
  const heading = headingParts.length ? headingParts.join(" ") : "all"

  return (
    <div className="container mt-4">
      <form onSubmit={handleSubmit} className="field is-grouped mb-4">
        <div className="control is-expanded">
          <input
            className="input"
            type="text"
            placeholder="Search by title..."
            ref={queryRef}
            defaultValue={query}
          />
        </div>
        <div className="control is-expanded">
          <input
            className="input"
            type="text"
            placeholder="Filter by author username..."
            ref={authorRef}
            defaultValue={author}
          />
        </div>
        <div className="control">
          <button type="submit" className="button is-success">Search</button>
        </div>
      </form>

      <h2 className="title is-4">Search results for {heading}</h2>
      {posts.length === 0 ? (
        <p>No posts found.</p>
      ) : (
        <table className="table is-fullwidth is-striped">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Published</th>
            </tr>
          </thead>
          <tbody>
            {posts.map(post => (
              <tr key={post.id}>
                <td><Link to={`/posts/${post.id}`}>{post.title}</Link></td>
                <td>{post.user.username}</td>
                <td>{post.publication_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  )
}
