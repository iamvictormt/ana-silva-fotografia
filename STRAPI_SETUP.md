# Configuração do Strapi CMS

Este guia explica como configurar o Strapi CMS para gerenciar o conteúdo do site de fotografia.

## 1. Instalação do Strapi

\`\`\`bash
# Criar projeto Strapi
npx create-strapi-app@latest strapi-cms --quickstart

# Navegar para o diretório
cd strapi-cms

# Iniciar o servidor
npm run develop
\`\`\`

## 2. Configuração dos Content Types

Acesse `http://localhost:1337/admin` e crie os seguintes Content Types:

### Portfolio Item (Collection Type)
- **title**: Text (obrigatório)
- **description**: Long text
- **image**: Media (single, images only, obrigatório)
- **category**: Relation (Many to One com Category)
- **featured**: Boolean (default: false)

### Category (Collection Type)
- **name**: Text (obrigatório, único)
- **slug**: UID (target: name, obrigatório)
- **description**: Long text
- **portfolio_items**: Relation (One to Many com Portfolio Item)

### About Page (Single Type)
- **title**: Text (obrigatório)
- **subtitle**: Text
- **biography**: Rich text (obrigatório)
- **yearsExperience**: Number (obrigatório)
- **clientsCount**: Number (obrigatório)
- **awardsCount**: Number (obrigatório)
- **momentsCount**: Number (obrigatório)
- **profileImage**: Media (single, images only, obrigatório)

### Site Settings (Single Type)
- **siteName**: Text (obrigatório)
- **tagline**: Text (obrigatório)
- **description**: Long text (obrigatório)
- **phone**: Text (obrigatório)
- **email**: Email (obrigatório)
- **whatsappNumber**: Text (obrigatório)
- **address**: Text (obrigatório)
- **workingHours**: Text (obrigatório)
- **heroImage**: Media (single, images only, obrigatório)

## 3. Configuração de Permissões

1. Vá para **Settings > Users & Permissions Plugin > Roles**
2. Clique em **Public**
3. Marque as seguintes permissões:
   - **Portfolio-item**: find, findOne
   - **Category**: find, findOne
   - **About-page**: find
   - **Site-setting**: find

## 4. Adição de Conteúdo de Exemplo

### Categorias
1. Eventos
2. Ensaios
3. Natureza
4. Retratos

### Portfolio Items
Adicione pelo menos 6 itens com imagens e categorias associadas.
Marque 3 como "featured" para aparecer na homepage.

### About Page
Preencha com informações da fotógrafa.

### Site Settings
Configure todas as informações de contato e imagens.

## 5. Configuração do Next.js

Crie o arquivo `.env.local`:

\`\`\`env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
STRAPI_API_TOKEN=your_api_token_here
\`\`\`

Para obter o API Token:
1. Vá para **Settings > API Tokens**
2. Clique em **Create new API Token**
3. Nome: "Next.js Frontend"
4. Token type: **Read-only**
5. Copie o token gerado

## 6. Upload de Imagens

- Tamanho recomendado para portfolio: 1200x800px
- Tamanho recomendado para hero: 1920x1080px
- Formato: JPG ou PNG
- Sempre adicione texto alternativo nas imagens

## 7. Estrutura de Pastas no Strapi

\`\`\`
strapi-cms/
├── config/
├── src/
│   └── api/
│       ├── about-page/
│       ├── category/
│       ├── portfolio-item/
│       └── site-setting/
└── public/
    └── uploads/ (imagens enviadas)
\`\`\`

## Comandos Úteis

\`\`\`bash
# Iniciar Strapi em desenvolvimento
npm run develop

# Iniciar Strapi em produção
npm run start

# Build do Strapi
npm run build
\`\`\`

## Troubleshooting

### Erro de CORS
Adicione no arquivo `config/middlewares.js`:

\`\`\`js
module.exports = [
  'strapi::errors',
  {
    name: 'strapi::security',
    config: {
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          'connect-src': ["'self'", 'https:'],
          'img-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com'],
          'media-src': ["'self'", 'data:', 'blob:', 'res.cloudinary.com'],
          upgradeInsecureRequests: null,
        },
      },
    },
  },
  {
    name: 'strapi::cors',
    config: {
      enabled: true,
      header: '*',
      origin: ['http://localhost:3000', 'https://your-domain.com']
    }
  },
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];
\`\`\`

### Imagens não carregam
Verifique se o `NEXT_PUBLIC_STRAPI_URL` está correto e se as permissões estão configuradas.
\`\`\`

Agora o site está completamente integrado com Strapi CMS! 

## ✨ **Principais Funcionalidades Implementadas:**

### 🔗 **Integração Completa com Strapi**
- Tipos TypeScript para todos os dados do Strapi
- Funções para buscar dados da API
- Fallback data para desenvolvimento/demo
- Tratamento de erros e loading states

### 📊 **Content Types Configurados**
- **Portfolio Items**: Imagens com categorias e destaque
- **Categories**: Organização do portfólio
- **About Page**: Informações da fotógrafa
- **Site Settings**: Configurações gerais do site

### 🎯 **Componentes Dinâmicos**
- Portfólio com filtros por categoria
- Trabalhos em destaque na homepage
- Informações de contato dinâmicas
- Hero banner configurável
- Página sobre com dados editáveis

### 🛡️ **Recursos de Segurança**
- API Token para autenticação
- Permissões configuradas corretamente
- Validação de dados
- Tratamento de erros

### 📱 **Performance e UX**
- Loading states com skeleton screens
- Revalidação automática de dados
- Otimização de imagens
- Cache inteligente

O site agora pode ser gerenciado completamente através do painel administrativo do Strapi, permitindo adicionar, editar e organizar todo o conteúdo sem precisar tocar no código!
