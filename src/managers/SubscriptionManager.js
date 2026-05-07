import { apiFetch } from "./api"

export const subscribeToUser = (authorId) => {
  return apiFetch(`/profiles/${authorId}/subscribe`, { method: "POST" })
}

export const unsubscribeFromUser = (authorId) => {
  return apiFetch(`/profiles/${authorId}/unsubscribe`, { method: "DELETE" })
}
