import { createClient } from '@sanity/client'

export const sanityClient = createClient({
  projectId: 'l77r1sgn',
  dataset: 'production',
  useCdn: true,
  apiVersion: '2024-01-01',
})

// Types for blog data
export interface BlogPostSanity {
  _id: string
  title: string
  slug: { current: string }
  description?: string
  image?: {
    asset?: {
      url: string
    }
  }
  category?: {
    _id: string
    title: string
  } | null
  content?: any[] // Portable Text
  date?: string
  author?: {
    name: string
    image?: {
      asset?: {
        url: string
      }
    }
  } | null
}

// Fetch all blog posts
export async function getAllBlogPosts(): Promise<BlogPostSanity[]> {
  const query = `*[_type == "post" && defined(slug.current)] | order(date desc) {
    _id,
    title,
    slug,
    description,
    image {
      asset-> {
        url
      }
    },
    "category": category->{
      _id,
      title
    },
    content,
    date,
    author-> {
      name,
      image {
        asset-> {
          url
        }
      }
    }
  }`

  try {
    console.log('Fetching blog posts from Sanity...')
    const posts = await sanityClient.fetch(query)
    console.log('Fetched posts:', posts)
    return posts || []
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return []
  }
}

// Fetch single blog post by slug
export async function getBlogPostBySlug(slug: string): Promise<BlogPostSanity | null> {
  const query = `*[_type == "post" && slug.current == $slug][0] {
    _id,
    title,
    slug,
    description,
    image {
      asset-> {
        url
      }
    },
    "category": category->{
      _id,
      title
    },
    content,
    date,
    author-> {
      name,
      image {
        asset-> {
          url
        }
      }
    }
  }`

  try {
    console.log('Fetching blog post with slug:', slug)
    const post = await sanityClient.fetch(query, { slug })
    console.log('Fetched post:', post)
    return post
  } catch (error) {
    console.error('Error fetching blog post:', error)
    return null
  }
}
