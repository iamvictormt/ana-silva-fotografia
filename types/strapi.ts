export interface StrapiImage {
  id: number
  attributes: {
    name: string
    alternativeText: string
    caption?: string
    width: number
    height: number
    formats?: {
      thumbnail?: { url: string }
      small?: { url: string }
      medium?: { url: string }
      large?: { url: string }
    }
    url: string
  }
}

export interface StrapiResponse<T> {
  data: T
  meta: {
    pagination?: {
      page: number
      pageSize: number
      pageCount: number
      total: number
    }
  }
}

export interface PortfolioItem {
  id: number
  attributes: {
    title: string
    description?: string
    category: {
      data: {
        id: number
        attributes: {
          name: string
          slug: string
        }
      }
    }
    image: {
      data: StrapiImage
    }
    featured: boolean
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
}

export interface Category {
  id: number
  attributes: {
    name: string
    slug: string
    description?: string
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
}

export interface AboutPage {
  id: number
  attributes: {
    title: string
    subtitle: string
    biography: string
    yearsExperience: number
    clientsCount: number
    awardsCount: number
    momentsCount: number
    profileImage: {
      data: StrapiImage
    }
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
}

export interface SiteSettings {
  id: number
  attributes: {
    siteName: string
    tagline: string
    description: string
    phone: string
    email: string
    whatsappNumber: string
    address: string
    workingHours: string
    heroImage: {
      data: StrapiImage
    }
    createdAt: string
    updatedAt: string
    publishedAt: string
  }
}
