import { apiFetch } from "./api"

export const getPostComments = (postId) => {
  return apiFetch(`/posts/${postId}/comments`)
}

export const getComment = (commentId) => {
  return apiFetch(`/comments/${commentId}`)
}

export const createComment = (postId, comment) => {
  return apiFetch(`/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment)
  })
}

export const updateComment = (commentId, comment) => {
  return apiFetch(`/comments/${commentId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comment)
  })
}

export const deleteComment = (commentId) => {
  return apiFetch(`/comments/${commentId}`, { method: "DELETE" })
}
