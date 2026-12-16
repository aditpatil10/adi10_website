import { Link, useParams } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import PageTransition from '../components/PageTransition'
import { getPost, formatDate } from '../content/posts'

function WritingPost() {
  const { slug } = useParams()
  const post = slug ? getPost(slug) : undefined

  if (!post) {
    return (
      <PageTransition>
        <section className="mx-auto max-w-3xl px-6 pt-44 pb-32 text-center">
          <h1 className="section-title text-mist-100">
            This writing wandered off.
          </h1>
          <Link
            to="/writings"
            className="mt-8 inline-block rounded-sm text-sm text-aura-300 underline-offset-4 hover:underline"
          >
            ← Back to all writings
          </Link>
        </section>
      </PageTransition>
    )
  }

  return (
    <PageTransition>
      <article className="mx-auto max-w-[42rem] px-6 pt-36 pb-32 sm:pt-44">
        <Link
          to="/writings"
          className="inline-flex min-h-11 items-center rounded-sm text-sm text-mist-500 transition-colors hover:text-mist-100"
        >
          ← Writings
        </Link>

        <header className="mt-6 border-b border-white/[0.07] pb-10">
          <div className="flex items-center gap-3 text-xs tracking-[0.08em] text-mist-500">
            <span>{formatDate(post.date)}</span>
            <span className="h-1 w-1 rounded-full bg-mist-500" />
            <span>{post.readingTime}</span>
          </div>
          <h1 className="page-title mt-4">
            {post.title}
          </h1>
        </header>

        <div
          className="mt-10 space-y-6 text-[1.0625rem] leading-[1.85] text-mist-300 sm:text-[1.125rem]
            [&_a]:text-aura-300 [&_a]:underline [&_a]:decoration-aura-300/40 [&_a]:underline-offset-4 hover:[&_a]:decoration-aura-300
            [&_blockquote]:my-10 [&_blockquote]:border-l-2 [&_blockquote]:border-dawn-400/50 [&_blockquote]:pl-6 [&_blockquote]:font-display [&_blockquote]:text-[1.35rem] [&_blockquote]:leading-snug [&_blockquote]:font-light [&_blockquote]:text-mist-100 [&_blockquote]:italic
            [&_h2]:mt-14 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-[1.7rem] [&_h2]:leading-tight [&_h2]:font-light [&_h2]:tracking-[-0.01em] [&_h2]:text-mist-100
            [&_hr]:my-12 [&_hr]:border-white/[0.08]
            [&_li]:ml-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6
            [&_strong]:font-medium [&_strong]:text-mist-100
            [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6"
        >
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>
    </PageTransition>
  )
}

export default WritingPost
