// Runs before `vite build` (npm "prebuild"). Saves a copy of /api/bootstrap
// into src/data/snapshot.json so the public site can render real content
// instantly, even while the Render API is waking from a cold start (30-60s).
// The live fetch still runs on page load and replaces the snapshot.
//
// Never fails the build: if the API can't be reached, the existing snapshot
// file is kept as-is.
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outFile = path.join(root, 'src', 'data', 'snapshot.json')

const readEnvFile = (name) => {
    try {
        const line = fs.readFileSync(path.join(root, name), 'utf8')
            .split('\n')
            .find((l) => l.trim().startsWith('VITE_API_URL='))
        return line?.split('=').slice(1).join('=').trim()
    } catch {
        return undefined
    }
}

const apiUrl = (process.env.VITE_API_URL || readEnvFile('.env.production') || '').replace(/\/+$/, '')

// A cold Render instance can take up to a minute to answer, so allow a long
// timeout and a retry before giving up.
const TIMEOUT_MS = 90_000
const ATTEMPTS = 2

const fetchBootstrap = async () => {
    for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
        try {
            const res = await fetch(`${apiUrl}/api/bootstrap`, { signal: AbortSignal.timeout(TIMEOUT_MS) })
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const json = await res.json()
            if (!json?.data) throw new Error('response has no data')
            return json.data
        } catch (err) {
            console.warn(`[snapshot] attempt ${attempt}/${ATTEMPTS} failed: ${err.message}`)
        }
    }
    return null
}

if (!apiUrl || apiUrl.includes('localhost')) {
    console.warn('[snapshot] no production VITE_API_URL — keeping existing snapshot')
} else {
    const data = await fetchBootstrap()
    if (data) {
        const { content, skills, projects, posts } = data
        fs.mkdirSync(path.dirname(outFile), { recursive: true })
        fs.writeFileSync(outFile, JSON.stringify({ content, skills, projects, posts }))
        console.log(`[snapshot] saved ${skills?.length ?? 0} skills, ${projects?.length ?? 0} projects, ${posts?.length ?? 0} posts`)
    } else {
        console.warn('[snapshot] API unreachable — keeping existing snapshot')
    }
}

if (!fs.existsSync(outFile)) {
    fs.mkdirSync(path.dirname(outFile), { recursive: true })
    fs.writeFileSync(outFile, '{}')
}
