import { apiFetch } from "./api"

export const getProfiles = () => {
  return apiFetch("/profiles")
}

export const getProfile = (id) => {
  return apiFetch(`/profiles/${id}`)
}

export const deactivateUser = (id) => {
  return apiFetch(`/profiles/${id}/deactivate`, { method: "PUT" })
}

export const reactivateUser = (id) => {
  return apiFetch(`/profiles/${id}/reactivate`, { method: "PUT" })
}

export const changeUserType = (id, userType) => {
  return apiFetch(`/profiles/${id}/type`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ user_type: userType })
  })
}

export const getDemotionQueue = () => {
  return apiFetch("/demotionqueue")
}

export const cancelDemotionQueueItem = (id) => {
  return apiFetch(`/demotionqueue/${id}`, { method: "DELETE" })
}

export const updateProfile = (id, data) => {
  return apiFetch(`/profiles/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  })
}

export const uploadProfileImage = (id, formData) => {
  // No Content-Type header — browser sets it automatically with the multipart boundary
  return apiFetch(`/profiles/${id}/image`, {
    method: "PUT",
    body: formData
  })
}
