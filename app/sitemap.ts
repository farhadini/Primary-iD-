import type { MetadataRoute } from "next"
import { POSTS } from "@/lib/blog/posts"

const SITE = "https://myprimaryid.com"

export default function sitemap(): MetadataRoute.Sitemap {
  // No date on these: a date that changes on every visit teaches Google to ignore dates.
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${SITE}/`,  changeFrequency: "weekly",  priority: 1.0 },
    { url: `${SITE}/oral-systemic/`,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/team/`,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/about/`,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/new-patient/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/five-dimensions/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/second-opinion/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/preventive-care/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/airway-sleep/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/your-mouth-keeps-the-score/`,  changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/primaryinnovationlab/`,  changeFrequency: "monthly", priority: 0.6 },

    { url: `${SITE}/membership/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/clear-aligners/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/emergency-dentist/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/teeth-whitening/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/jaw-pain/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/longevity/`,  changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/book/`,  changeFrequency: "monthly", priority: 0.8 },

    { url: `${SITE}/collective/`,  changeFrequency: "monthly", priority: 0.8 },

    // Legacy SEO preservation
    { url: `${SITE}/dental-implant/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/dental-implant/zirconia/`,  changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/cosmetic-dentistry/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/safe-mercury-removal/`,  changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/wholistic-dentistry/`,  changeFrequency: "monthly", priority: 0.9 },

    { url: `${SITE}/blogs/`,  changeFrequency: "weekly",  priority: 0.8 },
    { url: `${SITE}/faq/`,  changeFrequency: "monthly", priority: 0.6 },
  ]

  const blogPosts: MetadataRoute.Sitemap = POSTS.map((post) => ({
    url: `${SITE}/blogs/${post.slug}/`,
    lastModified: post.dateModified ? new Date(post.dateModified) : new Date(post.datePublished),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...staticPages, ...blogPosts]
}
