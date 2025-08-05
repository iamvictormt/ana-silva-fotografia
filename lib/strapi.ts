import type { PortfolioItem, Category, AboutPage, SiteSettings } from "@/types/strapi"

// Dados mockados para desenvolvimento - sem integração Strapi
export const mockData = {
  portfolioItems: [
    {
      id: 1,
      attributes: {
        title: "Casamento Romântico",
        description: "Cerimônia ao ar livre com decoração clássica e momentos únicos",
        category: { data: { id: 1, attributes: { name: "Eventos", slug: "eventos" } } },
        image: {
          data: {
            id: 1,
            attributes: {
              url: "https://images.unsplash.com/photo-1519741497674-611481863552?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Casamento ao ar livre com noivos se beijando",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: true,
        createdAt: "2024-01-01",
        updatedAt: "2024-01-01",
        publishedAt: "2024-01-01",
      },
    },
    {
      id: 2,
      attributes: {
        title: "Ensaio Casal Pôr do Sol",
        description: "Sessão romântica durante o golden hour no parque",
        category: { data: { id: 2, attributes: { name: "Ensaios", slug: "ensaios" } } },
        image: {
          data: {
            id: 2,
            attributes: {
              url: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Casal abraçado durante pôr do sol",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: true,
        createdAt: "2024-01-02",
        updatedAt: "2024-01-02",
        publishedAt: "2024-01-02",
      },
    },
    {
      id: 3,
      attributes: {
        title: "Paisagem Natural",
        description: "Pôr do sol majestoso nas montanhas com cores vibrantes",
        category: { data: { id: 3, attributes: { name: "Natureza", slug: "natureza" } } },
        image: {
          data: {
            id: 3,
            attributes: {
              url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Paisagem montanhosa durante pôr do sol",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: true,
        createdAt: "2024-01-03",
        updatedAt: "2024-01-03",
        publishedAt: "2024-01-03",
      },
    },
    {
      id: 4,
      attributes: {
        title: "Retrato Feminino",
        description: "Retrato artístico com iluminação natural suave",
        category: { data: { id: 4, attributes: { name: "Retratos", slug: "retratos" } } },
        image: {
          data: {
            id: 4,
            attributes: {
              url: "https://images.unsplash.com/photo-1552699611-e2c208d5d9cf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
              alternativeText: "Retrato feminino com iluminação natural",
              width: 1887,
              height: 2830,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-04",
        updatedAt: "2024-01-04",
        publishedAt: "2024-01-04",
      },
    },
    {
      id: 5,
      attributes: {
        title: "Cerimônia de Casamento",
        description: "Momento emocionante da troca de alianças",
        category: { data: { id: 1, attributes: { name: "Eventos", slug: "eventos" } } },
        image: {
          data: {
            id: 5,
            attributes: {
              url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2069&q=80",
              alternativeText: "Cerimônia de casamento com troca de alianças",
              width: 2069,
              height: 1379,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-05",
        updatedAt: "2024-01-05",
        publishedAt: "2024-01-05",
      },
    },
    {
      id: 6,
      attributes: {
        title: "Ensaio Gestante",
        description: "Momento especial da maternidade em ambiente natural",
        category: { data: { id: 2, attributes: { name: "Ensaios", slug: "ensaios" } } },
        image: {
          data: {
            id: 6,
            attributes: {
              url: "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
              alternativeText: "Ensaio gestante em campo de flores",
              width: 1887,
              height: 2830,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-06",
        updatedAt: "2024-01-06",
        publishedAt: "2024-01-06",
      },
    },
    {
      id: 7,
      attributes: {
        title: "Floresta Encantada",
        description: "Raios de sol atravessando a densa vegetação",
        category: { data: { id: 3, attributes: { name: "Natureza", slug: "natureza" } } },
        image: {
          data: {
            id: 7,
            attributes: {
              url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80",
              alternativeText: "Floresta com raios de sol entre as árvores",
              width: 2071,
              height: 1381,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-07",
        updatedAt: "2024-01-07",
        publishedAt: "2024-01-07",
      },
    },
    {
      id: 8,
      attributes: {
        title: "Retrato Masculino",
        description: "Retrato corporativo com iluminação profissional",
        category: { data: { id: 4, attributes: { name: "Retratos", slug: "retratos" } } },
        image: {
          data: {
            id: 8,
            attributes: {
              url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1887&q=80",
              alternativeText: "Retrato masculino profissional",
              width: 1887,
              height: 2830,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-08",
        updatedAt: "2024-01-08",
        publishedAt: "2024-01-08",
      },
    },
    {
      id: 9,
      attributes: {
        title: "Festa de Aniversário",
        description: "Celebração familiar com momentos de alegria",
        category: { data: { id: 1, attributes: { name: "Eventos", slug: "eventos" } } },
        image: {
          data: {
            id: 9,
            attributes: {
              url: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Festa de aniversário com família reunida",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-09",
        updatedAt: "2024-01-09",
        publishedAt: "2024-01-09",
      },
    },
    {
      id: 10,
      attributes: {
        title: "Ensaio Família",
        description: "Momento especial em família no parque",
        category: { data: { id: 2, attributes: { name: "Ensaios", slug: "ensaios" } } },
        image: {
          data: {
            id: 10,
            attributes: {
              url: "https://images.unsplash.com/photo-1511895426328-dc8714191300?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Família feliz no parque durante ensaio",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-10",
        updatedAt: "2024-01-10",
        publishedAt: "2024-01-10",
      },
    },
    {
      id: 11,
      attributes: {
        title: "Lago Sereno",
        description: "Reflexos perfeitos em águas cristalinas ao amanhecer",
        category: { data: { id: 3, attributes: { name: "Natureza", slug: "natureza" } } },
        image: {
          data: {
            id: 11,
            attributes: {
              url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
              alternativeText: "Lago sereno com reflexos das montanhas",
              width: 2070,
              height: 1380,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-11",
        updatedAt: "2024-01-11",
        publishedAt: "2024-01-11",
      },
    },
    {
      id: 12,
      attributes: {
        title: "Retrato Artístico",
        description: "Jogo de luzes e sombras em retrato conceitual",
        category: { data: { id: 4, attributes: { name: "Retratos", slug: "retratos" } } },
        image: {
          data: {
            id: 12,
            attributes: {
              url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1888&q=80",
              alternativeText: "Retrato artístico feminino com jogo de luzes",
              width: 1888,
              height: 2830,
            },
          },
        },
        featured: false,
        createdAt: "2024-01-12",
        updatedAt: "2024-01-12",
        publishedAt: "2024-01-12",
      },
    },
  ],
  categories: [
    {
      id: 1,
      attributes: {
        name: "Eventos",
        slug: "eventos",
        description: "Casamentos, formaturas, aniversários e eventos corporativos",
        createdAt: "2024-01-01",
        updatedAt: "2024-01-01",
        publishedAt: "2024-01-01",
      },
    },
    {
      id: 2,
      attributes: {
        name: "Ensaios",
        slug: "ensaios",
        description: "Ensaios individuais, casal, família e gestante",
        createdAt: "2024-01-01",
        updatedAt: "2024-01-01",
        publishedAt: "2024-01-01",
      },
    },
    {
      id: 3,
      attributes: {
        name: "Natureza",
        slug: "natureza",
        description: "Paisagens, vida selvagem e fotografia de natureza",
        createdAt: "2024-01-01",
        updatedAt: "2024-01-01",
        publishedAt: "2024-01-01",
      },
    },
    {
      id: 4,
      attributes: {
        name: "Retratos",
        slug: "retratos",
        description: "Retratos artísticos e corporativos",
        createdAt: "2024-01-01",
        updatedAt: "2024-01-01",
        publishedAt: "2024-01-01",
      },
    },
  ],
  aboutPage: {
    id: 1,
    attributes: {
      title: "Ana Silva",
      subtitle: "Transformando momentos em memórias eternas",
      biography:
        "Olá! Sou Ana Silva, fotógrafa profissional há mais de 8 anos, apaixonada por capturar a essência de cada momento. Minha jornada começou como hobby durante a faculdade e se transformou em uma carreira dedicada a eternizar as emoções mais puras através das lentes.\n\nEspecializo-me em fotografia de eventos, ensaios e natureza, sempre buscando contar histórias únicas através de cada imagem. Acredito que cada foto deve transmitir não apenas o que foi visto, mas também o que foi sentido naquele momento especial.",
      yearsExperience: 8,
      clientsCount: 500,
      awardsCount: 15,
      momentsCount: 1000,
      profileImage: {
        data: {
          id: 1,
          attributes: {
            url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80",
            alternativeText: "Ana Silva - Fotógrafa Profissional",
            width: 1770,
            height: 2655,
          },
        },
      },
      createdAt: "2024-01-01",
      updatedAt: "2024-01-01",
      publishedAt: "2024-01-01",
    },
  },
  siteSettings: {
    id: 1,
    attributes: {
      siteName: "Ana Silva Fotografia",
      tagline: "Capturando Momentos Únicos",
      description: "Fotógrafa profissional especializada em eventos, ensaios e natureza",
      phone: "(11) 99999-9999",
      email: "contato@anasilva.com.br",
      whatsappNumber: "5511999999999",
      address: "São Paulo, SP - Brasil",
      workingHours: "Segunda a Sexta: 9h às 18h, Sábado: 9h às 14h",
      heroImage: {
        data: {
          id: 1,
          attributes: {
            url: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2127&q=80",
            alternativeText: "Fotógrafa profissional em ação",
            width: 2127,
            height: 1418,
          },
        },
      },
      createdAt: "2024-01-01",
      updatedAt: "2024-01-01",
      publishedAt: "2024-01-01",
    },
  },
}

// Funções simplificadas que retornam dados mockados
export async function getPortfolioItems(category?: string): Promise<PortfolioItem[]> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 500))

  if (category && category !== "todos") {
    return mockData.portfolioItems.filter((item) => item.attributes.category.data.attributes.slug === category)
  }

  return mockData.portfolioItems
}

export async function getFeaturedPortfolioItems(): Promise<PortfolioItem[]> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 300))

  return mockData.portfolioItems.filter((item) => item.attributes.featured).slice(0, 6)
}

export async function getPortfolioItem(id: string): Promise<PortfolioItem | null> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 200))

  const item = mockData.portfolioItems.find((item) => item.id.toString() === id)
  return item || null
}

export async function getCategories(): Promise<Category[]> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 200))

  return mockData.categories
}

export async function getAboutPage(): Promise<AboutPage | null> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 200))

  return mockData.aboutPage
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  // Simular delay de rede
  await new Promise((resolve) => setTimeout(resolve, 200))

  return mockData.siteSettings
}

// Função para obter URL de mídia (simplificada para dados mockados)
export function getStrapiMedia(media: any) {
  if (!media?.data?.attributes?.url) return null
  return media.data.attributes.url
}

// Função para obter URL do Strapi (não utilizada com dados mockados)
export function getStrapiURL(path = "") {
  return path
}

// Manter compatibilidade com código existente
export const fallbackData = mockData
