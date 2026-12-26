import data from '../data/snapshot.json'

// Build-time copy of /api/bootstrap (written by scripts/snapshot.mjs). Slices
// seed their initial state from it and mark it `stale`, so the public site
// renders real content immediately while the live fetch — which can take
// 30-60s when the Render API is cold — still runs and replaces it.
export const snapshot = data || {}

export const hasItems = (list) => Array.isArray(list) && list.length > 0
