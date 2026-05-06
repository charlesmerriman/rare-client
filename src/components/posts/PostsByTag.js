import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import { getPostsByTag } from "../../managers/PostManager"

export const PostsByTag = () => {
  const { tagId } = useParams()
  const [tag, setTag] = useState(null)
  const [posts, setPosts] = useState([])

  useEffect(() => {
    getPostsByTag(tagId).then(data => {
      setTag(data.tag)
      setPosts(data.posts)
    })
  }, [tagId])

  return (
    <div className="container mt-4">
      <h2 className="title is-4">
        Posts tagged: {tag ? tag.label : "..."}
      </h2>
      <Link to="/posts" className="button is-light mb-5">Back to Posts</Link>
      {posts.length === 0 ? (
        <p>No approved posts with this tag yet.</p>
      ) : (
        <div className="columns is-multiline">
          {posts.map(post => {
            const authorName = `${post.user.first_name} ${post.user.last_name}`.trim() || post.user.username
            return (
              <div key={post.id} className="column is-one-third-desktop is-half-tablet">
                <div className="card" style={{ height: "100%" }}>
                  <div className="card-content">
                    <p className="title is-5 mb-1">
                      <Link to={`/posts/${post.id}`}>{post.title}</Link>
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
      )}
    </div>
  )
}
