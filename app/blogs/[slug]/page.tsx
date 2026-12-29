import { careFor } from "@/lib/blog/care"
import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { POSTS, getPostBySlug } from "@/lib/blog/posts"
import { SiteHeader, SiteFooter, ArticleContainer, Hero, PALETTE } from "@/components/site-shell"
import { BlogPostingSchema, BreadcrumbSchema } from "@/components/schema"
import { metaDescription } from "@/lib/blog/meta"
import { SHARE_IMAGE } from "@/lib/share-image"

export async function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) {
    return { title: "Post not found", robots: { index: false, follow: false } }
  }
  const url = `https://myprimaryid.com/blogs/${post.slug}/`
  return {
    title: post.title,
    description: metaDescription(post.excerpt),
    alternates: { canonical: url },
    openGraph: {
    images: [SHARE_IMAGE],
      type: "article",
      title: post.title,
      description: post.excerpt,
      url,
      authors: [post.author],
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
    },
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const care = careFor(post)

  const url = `https://myprimaryid.com/blogs/${post.slug}/`

  return (
    <>
      <SiteHeader />
      <BlogPostingSchema
        headline={post.title}
        description={post.excerpt}
        datePublished={post.datePublished}
        dateModified={post.dateModified}
        author={post.author}
        url={url}
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://myprimaryid.com/" },
        { name: "Primary Journal", url: "https://myprimaryid.com/blogs/" },
        { name: post.title, url },
      ]} />

      <ArticleContainer>
        <Hero
          eyebrow={`${post.category} · ${new Date(post.datePublished).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`}
          title={post.title}
          subtitle={post.excerpt}
        />

        {post.content ? (
          <div
            style={{ color: PALETTE.body, lineHeight: 1.75 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        ) : (
          <div style={{ color: PALETTE.body, lineHeight: 1.75 }}>
            <p>
              The full text of this article is being migrated from our previous site and will be back online
              shortly. In the meantime, if you'd like Dr. Gabi's perspective on this topic, the most direct
              path is to bring it up at your next visit. It's exactly the kind of conversation a comprehensive
              intake is designed for.
            </p>
            <p style={{ color: PALETTE.muted, fontStyle: "italic", fontSize: 15 }}>
              Posted by {post.author} · {new Date(post.datePublished).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
            </p>
          </div>
        )}
        <p style={{ margin: "40px 0 0", fontSize: 18 }}>
          Next: <a href={care.href} style={{ color: PALETTE.navy, fontWeight: 600 }}>{care.label}</a>
        </p>

        {/* Conversion footer : appears at the bottom of every blog post */}
        <div className="panel">
          <h3>Want this evaluated <em>for your mouth?</em></h3>
          <p>Build your Primary iD at home in about eight minutes, or talk to us directly.</p>
          <div className="acts">
            <a className="pill" href="/primary-id/">Start the assessment</a>
            <a className="txt" href="/book/">Book a visit</a>
            <a className="txt" href="tel:+13108268260">Call (310) 826-8260</a>
          </div>
          <p style={{ fontSize: 15 }}>All PPO plans accepted. Membership available.</p>
        </div>
      </ArticleContainer>
      <SiteFooter />
    </>
  )
}
