import { useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import { useState, useEffect } from 'react'

const files = import.meta.glob('/content/blog/*.md', { query: '?raw', import: 'default' })

export default function Post() {
  const { slug } = useParams()
  const path = `/content/blog/${slug}.md`
  const [content, setContent] = useState('')

  useEffect(() => {
    if (files[path]) {
      files[path]().then((raw) => setContent(raw))
    }
  }, [path])

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="prose prose-neutral max-w-none bg-white p-6 rounded-2xl border">
        <ReactMarkdown>{content || '# Loading…'}</ReactMarkdown>
      </div>
    </div>
  )
}
