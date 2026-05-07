import { apiFetch } from "./api"

export const getAllPosts = (page = 1, categoryId = null, sort = 'newest') => {
  const params = new URLSearchParams({ page, sort })
  if (categoryId) params.set('category_id', categoryId)
  return apiFetch(`/posts?${params}`)
}

export const getPost = (postId) => {
  return apiFetch(`/posts/${postId}`)
}

export const createPost = (post) => {
  return apiFetch("/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  })
}

export const getSubscribedPosts = () => {
  return apiFetch("/subscribedposts")
}

export const getMyPosts = () => {
  return apiFetch("/myposts")
}

export const updatePost = (postId, post) => {
  return apiFetch(`/posts/${postId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(post)
  })
}

export const deletePost = (postId) => {
  return apiFetch(`/posts/${postId}`, { method: "DELETE" })
}

export const getPostsByCategory = (categoryId) => {
  return apiFetch(`/categories/${categoryId}/posts`)
}

export const getPostsByTag = (tagId) => {
  return apiFetch(`/tags/${tagId}/posts`)
}

export const getPostsByUser = (userId) => {
  return apiFetch(`/profiles/${userId}/posts`)
}

export const getUnapprovedPosts = () => {
  return apiFetch("/unapprovedposts")
}

export const approvePost = (postId) => {
  return apiFetch(`/posts/${postId}/approve`, { method: "PUT" })
}

export const unapprovePost = (postId) => {
  return apiFetch(`/posts/${postId}/unapprove`, { method: "PUT" })
}

export const getApprovedPosts = () => {
  return apiFetch("/approvedposts")
}

export const searchPosts = (query, author) => {
  const params = new URLSearchParams()
  if (query) params.set("q", query)
  if (author) params.set("author", author)
  return apiFetch(`/posts/search?${params}`)
}

export const uploadPostImage = (postId, formData) => {
  // No Content-Type header — browser sets it automatically with the multipart boundary
  return apiFetch(`/posts/${postId}/image`, {
    method: "PUT",
    body: formData
  })
}

export const updatePostTags = (postId, tagIds) => {
  return apiFetch(`/posts/${postId}/tags`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ tag_ids: tagIds })
  })
}
