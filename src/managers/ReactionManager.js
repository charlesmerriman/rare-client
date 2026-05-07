import { apiFetch } from "./api"

export const getReactions = () => {
  return apiFetch("/reactions")
}

export const createReaction = (reaction) => {
  return apiFetch("/reactions", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reaction)
  })
}

export const getPostReactions = (postId) => {
  return apiFetch(`/posts/${postId}/reactions`)
}

export const addPostReaction = (postId, reactionId) => {
  return apiFetch(`/posts/${postId}/reactions`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reaction_id: reactionId })
  })
}

export const removePostReaction = (postId, reactionId) => {
  return apiFetch(`/posts/${postId}/reactions/${reactionId}`, { method: "DELETE" })
}
