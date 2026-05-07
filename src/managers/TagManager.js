import { apiFetch } from "./api"

export const getTags = () => {
  return apiFetch("/tags")
}

export const getTag = (id) => {
  return apiFetch(`/tags/${id}`)
}

export const createTag = (label) => {
  return apiFetch("/tags", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ label })
  })
}

export const updateTag = (id, label) => {
  return apiFetch(`/tags/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ label })
  })
}

export const deleteTag = (id) => {
  return apiFetch(`/tags/${id}`, { method: "DELETE" })
}
