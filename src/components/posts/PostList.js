import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getAllPosts } from "../../managers/PostManager"
import { getCategories } from "../../managers/CategoryManager"
import { getTags } from "../../managers/TagManager"

export const PostList = () => {
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [tags, setTags] = useState([])
  const [selectedCategory, setSelectedCategory] = useState("")
  const navigate = useNavigate()
  const currentUserId = parseInt(localStorage.getItem("current_user_id"))

  useEffect(() => {
    getAllPosts().then(setPosts)
    getCategories().then(setCategories)
    getTags().then(setTags)
  }, [])

  const filteredPosts = selectedCategory
    ? posts.filter(post => post.category && post.category.id === parseInt(selectedCategory))
    : posts

  return (
    <div className="container mt-4">
      <h2 className="title is-4">Posts</h2>
      <div className="is-flex mb-5" style={{ gap: "1rem" }}>
        <div className="field">
          <div className="control">
            <div className="select">
              <select value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
                <option value="">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="field">
          <div className="control">
            <div className="select">
              <select value="" onChange={e => { if (e.target.value) navigate(`/tags/${e.target.value}/posts`) }}>
                <option value="">Filter by Tag</option>
                {tags.map(tag => (
                  <option key={tag.id} value={tag.id}>{tag.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="columns is-multiline">
        {filteredPosts.map(post => {
          const authorName = `${post.user.first_name} ${post.user.last_name}`.trim() || post.user.username
          return (
            <div key={post.id} className="column is-one-third-desktop is-half-tablet">
              <div className="card" style={{ height: "100%" }}>
                <div className="card-content">
                  <p className="title is-5 mb-1">
                    <Link to={`/posts/${post.id}`}>{post.title}</Link>
                    {!post.approved && post.user.id === currentUserId && (
                      <span className="tag is-warning ml-2">Pending Review</span>
                    )}
                  </p>
                  <p className="is-size-6 has-text-grey mb-3">{authorName}</p>
                  <p className="content is-size-7 mb-3">{post.excerpt}</p>
                  <div>
                    {post.category && (
                      <span className="tag is-link is-light mr-2">{post.category.label}</span>
                    )}
                    <span className="tag is-light">{post.publication_date}</span>
                  </div>
                </div>
                <footer className="card-footer">
                  <span className="card-footer-item">{post.comment_count} comments</span>
                  <span className="card-footer-item">{post.reaction_count} reactions</span>
                </footer>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
