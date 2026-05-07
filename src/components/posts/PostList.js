import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { getAllPosts } from "../../managers/PostManager"
import { getCategories } from "../../managers/CategoryManager"
import { getTags } from "../../managers/TagManager"
import { useFetch } from "../../hooks/useFetch"

export const PostList = () => {
  const [selectedCategory, setSelectedCategory] = useState("")
  const [selectedSort, setSelectedSort] = useState("newest")
  const [currentPage, setCurrentPage] = useState(1)
  const navigate = useNavigate()
  const currentUserId = parseInt(localStorage.getItem("current_user_id"))

  const { data: postsData, loading: postsLoading, error: postsError } = useFetch(
    () => getAllPosts(currentPage, selectedCategory || null, selectedSort),
    [currentPage, selectedCategory, selectedSort]
  )

  // Categories and tags only need to load once — no deps means run on mount only
  const { data: categories } = useFetch(() => getCategories(), [])
  const { data: tags } = useFetch(() => getTags(), [])

  const posts = postsData?.results ?? []
  const totalPages = postsData?.total_pages ?? 1

  const handleCategoryChange = (e) => {
    setSelectedCategory(e.target.value)
    // Reset to page 1 so we don't land on a non-existent page for the new filter
    setCurrentPage(1)
  }

  const handleSortChange = (e) => {
    setSelectedSort(e.target.value)
    setCurrentPage(1)
  }

  return (
    <div className="container mt-4">
      <h2 className="title is-4">Posts</h2>
      <div className="is-flex mb-5" style={{ gap: "1rem" }}>
        <div className="field">
          <div className="control">
            <div className="select">
              <select value={selectedCategory} onChange={handleCategoryChange}>
                <option value="">All Categories</option>
                {(categories ?? []).map(cat => (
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
                {(tags ?? []).map(tag => (
                  <option key={tag.id} value={tag.id}>{tag.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
        <div className="field">
          <div className="control">
            <div className="select">
              <select value={selectedSort} onChange={handleSortChange}>
                <option value="newest">Newest First</option>
                <option value="most_commented">Most Commented</option>
                <option value="most_reactions">Most Reactions</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {postsLoading && (
        <progress className="progress is-small is-primary" max="100"></progress>
      )}

      {postsError && (
        <div className="notification is-danger">
          Could not load posts. Please check your connection and try again.
        </div>
      )}

      {!postsLoading && !postsError && (
        <>
          <div className="columns is-multiline">
            {posts.map(post => {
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

          {totalPages > 1 && (
            <nav className="pagination is-centered mt-5" role="navigation" aria-label="pagination">
              <button
                className="pagination-previous"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage(p => p - 1)}
              >
                Previous
              </button>
              <button
                className="pagination-next"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage(p => p + 1)}
              >
                Next
              </button>
              <ul className="pagination-list">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNum => (
                  <li key={pageNum}>
                    <button
                      className={`pagination-link${currentPage === pageNum ? " is-current" : ""}`}
                      aria-label={`Go to page ${pageNum}`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </>
      )}
    </div>
  )
}
