import { Link } from 'react-router-dom'

const posts = import.meta.glob('/content/blog/*.md', { eager: true, query: '?raw', import: 'default' })

function toSlug(filename) {
  return filename.split('/').pop().replace('.md','')
}

export default function Blog() {
  const list = Object.entries(posts).map(([path, raw]) => {
    const lines = raw.trim().split('\n')
    const titleLine = lines.find(l => l.startsWith('# ')) || '# Untitled'
    const title = titleLine.replace('# ','').trim()
    const teaser = lines.find(l => l && !l.startsWith('#')) || ''
    return { slug: toSlug(path), title, teaser }
  })

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Roast Logic Blog</h1>
      <div className="space-y-6">
        {list.map(p => (
          <div key={p.slug} className="p-4 border rounded-2xl bg-white">
            <h2 className="text-xl font-semibold"><Link to={`/blog/${p.slug}`}>{p.title}</Link></h2>
            <p className="text-sm text-neutral-600 mt-1">{p.teaser.slice(0,160)}...</p>
            <Link to={`/blog/${p.slug}`} className="text-sm text-amber-900 mt-2 inline-block">Read →</Link>
          </div>
        ))}
      </div>
    </div>
  )
}
