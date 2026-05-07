export const API = "http://localhost:8000"

export const authHeader = () => ({
  "Authorization": `Token ${localStorage.getItem("auth_token")}`,
  "Accept": "application/json"
})

export const apiFetch = (path, options = {}) => {
  return fetch(`${API}${path}`, {
    ...options,
    headers: {
      ...authHeader(),
      ...options.headers,
    }
  }).then(res => {
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`)
    }
    // DELETE endpoints return 204 No Content — calling .json() on an empty body throws
    if (res.status === 204) return null
    return res.json()
  })
}
