import { apiFetch } from "./api"

export const getCategories = () => {
  return apiFetch("/categories")
}

export const getCategory = (id) => {
  return apiFetch(`/categories/${id}`)
}

export const createCategory = (category) => {
  return apiFetch("/categories", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(category)
  })
}

export const updateCategory = (id, category) => {
  return apiFetch(`/categories/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(category)
  })
}

export const deleteCategory = (id) => {
  return apiFetch(`/categories/${id}`, { method: "DELETE" })
}
