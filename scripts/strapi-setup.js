// Script para configurar o Strapi com os tipos de conteúdo necessários
// Execute este script após instalar o Strapi

const strapiSetup = {
  contentTypes: {
    // Portfolio Items
    "portfolio-item": {
      kind: "collectionType",
      collectionName: "portfolio_items",
      info: {
        singularName: "portfolio-item",
        pluralName: "portfolio-items",
        displayName: "Portfolio Item",
        description: "Items do portfólio de fotografia",
      },
      options: {
        draftAndPublish: true,
      },
      attributes: {
        title: {
          type: "string",
          required: true,
        },
        description: {
          type: "text",
        },
        image: {
          type: "media",
          multiple: false,
          required: true,
          allowedTypes: ["images"],
        },
        category: {
          type: "relation",
          relation: "manyToOne",
          target: "api::category.category",
          inversedBy: "portfolio_items",
        },
        featured: {
          type: "boolean",
          default: false,
        },
      },
    },

    // Categories
    category: {
      kind: "collectionType",
      collectionName: "categories",
      info: {
        singularName: "category",
        pluralName: "categories",
        displayName: "Category",
        description: "Categorias do portfólio",
      },
      options: {
        draftAndPublish: true,
      },
      attributes: {
        name: {
          type: "string",
          required: true,
          unique: true,
        },
        slug: {
          type: "uid",
          targetField: "name",
          required: true,
        },
        description: {
          type: "text",
        },
        portfolio_items: {
          type: "relation",
          relation: "oneToMany",
          target: "api::portfolio-item.portfolio-item",
          mappedBy: "category",
        },
      },
    },

    // About Page
    "about-page": {
      kind: "singleType",
      collectionName: "about_page",
      info: {
        singularName: "about-page",
        pluralName: "about-pages",
        displayName: "About Page",
        description: "Conteúdo da página sobre",
      },
      options: {
        draftAndPublish: true,
      },
      attributes: {
        title: {
          type: "string",
          required: true,
        },
        subtitle: {
          type: "string",
        },
        biography: {
          type: "richtext",
          required: true,
        },
        yearsExperience: {
          type: "integer",
          required: true,
        },
        clientsCount: {
          type: "integer",
          required: true,
        },
        awardsCount: {
          type: "integer",
          required: true,
        },
        momentsCount: {
          type: "integer",
          required: true,
        },
        profileImage: {
          type: "media",
          multiple: false,
          required: true,
          allowedTypes: ["images"],
        },
      },
    },

    // Site Settings
    "site-setting": {
      kind: "singleType",
      collectionName: "site_settings",
      info: {
        singularName: "site-setting",
        pluralName: "site-settings",
        displayName: "Site Settings",
        description: "Configurações gerais do site",
      },
      options: {
        draftAndPublish: true,
      },
      attributes: {
        siteName: {
          type: "string",
          required: true,
        },
        tagline: {
          type: "string",
          required: true,
        },
        description: {
          type: "text",
          required: true,
        },
        phone: {
          type: "string",
          required: true,
        },
        email: {
          type: "email",
          required: true,
        },
        whatsappNumber: {
          type: "string",
          required: true,
        },
        address: {
          type: "string",
          required: true,
        },
        workingHours: {
          type: "string",
          required: true,
        },
        heroImage: {
          type: "media",
          multiple: false,
          required: true,
          allowedTypes: ["images"],
        },
      },
    },
  },
}

console.log("Configuração do Strapi:")
console.log(JSON.stringify(strapiSetup, null, 2))

console.log("\n=== INSTRUÇÕES DE CONFIGURAÇÃO ===")
console.log("1. Instale o Strapi: npx create-strapi-app@latest strapi-cms")
console.log("2. Acesse o painel admin: http://localhost:1337/admin")
console.log("3. Crie os Content Types usando a configuração acima")
console.log("4. Configure as permissões para API pública")
console.log("5. Adicione conteúdo de exemplo")
console.log("6. Configure as variáveis de ambiente no Next.js")
