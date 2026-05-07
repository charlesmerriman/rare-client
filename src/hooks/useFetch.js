import { useState, useEffect } from "react"

/**
 * Wraps any async fetch call with loading/error/data state.
 *
 * @param {Function} fetchFn - A function that returns a promise (e.g. () => getAllPosts(page))
 * @param {Array} deps - Re-runs the fetch when any value in this array changes (like useEffect deps)
 */
export const useFetch = (fetchFn, deps = []) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Prevents setting state on an unmounted component if the fetch resolves after unmount
    let cancelled = false

    setLoading(true)
    setError(null)

    fetchFn()
      .then(result => {
        if (!cancelled) setData(result)
      })
      .catch(err => {
        if (!cancelled) setError(err.message)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => { cancelled = true }
  }, deps) // eslint-disable-line react-hooks/exhaustive-deps
  // fetchFn is intentionally excluded from deps — it's created inline and changes every render.
  // The caller controls re-fetch timing via the deps array.

  return { data, loading, error }
}
