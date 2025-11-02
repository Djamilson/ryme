# ReMy - Marketplace Social Sustentável

Marketplace social sustentável para compra, venda e troca de produtos usados, com foco em comunidade, reputação e sustentabilidade.

## 🚀 Stack Tecnológica

- **Next.js v16** - App Router
- **Prisma ORM** - Gerenciamento de banco de dados
- **NextAuth (beta)** - Autenticação
- **Tailwind CSS 4.1** - Estilização
- **TypeScript** - Tipagem estática
- **Nodemailer** - Envio de e-mails

## 📋 Funcionalidades

### ✅ Implementado

- ✅ Autenticação com NextAuth (Email, Google, GitHub)
- ✅ CRUD completo de produtos via Prisma
- ✅ Feed de itens com filtros inteligentes
- ✅ Sistema de avaliações e reputação
- ✅ Envio de e-mails automáticos
- ✅ Perfis públicos com histórico e badges
- ✅ Página inicial com Hero, categorias, destaques e CTA
- ✅ Página de compra (`/comprar`)
- ✅ Página de venda (`/vender`)
- ✅ Página de troca (`/trocar`)
- ✅ Página de minhas vendas (`/minhas-vendas`)
- ✅ Página de minhas trocas (`/minhas-trocas`)
- ✅ Perfil de usuário (`/perfil/[id]`)
- ✅ Detalhes do produto (`/item/[id]`)

## 🛠️ Configuração

### Pré-requisitos

- Node.js 18+ 
- PostgreSQL
- npm ou yarn

### Instalação

1. Clone o repositório:
```bash
git clone <repository-url>
cd remy
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas configurações:
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/remy?schema=public"

# NextAuth
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-secret-key-here-change-in-production

# OAuth Providers
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret

# Email (usando Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-email-password
SMTP_FROM=ReMy <noreply@remy.com>
```

4. Configure o banco de dados:
```bash
# Gerar Prisma Client
npm run db:generate

# Criar banco de dados e aplicar schema
npm run db:push

# Ou usar migrations
npm run db:migrate
```

5. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

Acesse `http://localhost:3000`

## 📦 Estrutura do Projeto

```
remy/
├── prisma/
│   └── schema.prisma          # Schema do Prisma
├── public/                    # Arquivos estáticos
├── src/
│   ├── app/                   # App Router do Next.js
│   │   ├── api/               # API Routes
│   │   ├── auth/              # Páginas de autenticação
│   │   ├── comprar/           # Página de compra
│   │   ├── vender/            # Página de venda
│   │   ├── trocar/            # Página de troca
│   │   ├── minhas-vendas/     # Minhas vendas
│   │   ├── minhas-trocas/     # Minhas trocas
│   │   ├── perfil/            # Perfis de usuário
│   │   ├── item/              # Detalhes do produto
│   │   ├── layout.tsx         # Layout raiz
│   │   ├── page.tsx           # Página inicial
│   │   └── globals.css        # Estilos globais
│   ├── components/            # Componentes React
│   │   ├── ui/                # Componentes UI (shadcn/ui)
│   │   ├── Navbar.tsx         # Navegação
│   │   ├── Hero.tsx           # Hero section
│   │   ├── ProductCard.tsx    # Card de produto
│   │   └── ...
│   ├── lib/                   # Utilitários
│   │   ├── prisma.ts          # Cliente Prisma
│   │   ├── auth.ts            # Configuração NextAuth
│   │   └── email.ts           # Serviço de e-mail
│   └── hooks/                 # React Hooks
```

## 🎨 Design System

### Paleta de Cores

- **Background**: `#ffffff`
- **Foreground**: `#171717`
- **Accent**: `#ed1d24` (vermelho principal)
- **Accent Hover**: `#dd242a`
- **Success**: `#1a7f64`
- **Orangermy**: `#e9a42e`
- **Primary/Secondary**: `#666666`

### Características

- Layout moderno e limpo
- Tipografia sans-serif contemporânea
- Cards com profundidade e sombras suaves
- Hover animations e microtransições fluidas
- Totalmente responsivo (mobile-first)

## 🎛️ Dashboard de Gerenciamento

O ReMy inclui um dashboard administrativo completo para gerenciar a plataforma.

### Acessar o Dashboard

1. Primeiro, você precisa ter um usuário com role `ADMIN` no banco de dados:

```sql
UPDATE "User" SET role = 'ADMIN' WHERE email = 'seu-email@exemplo.com';
```

Ou usando Prisma Studio:
```bash
npm run db:studio
```

2. Acesse `/dashboard` após fazer login com uma conta admin

### Funcionalidades do Dashboard

- **Visão Geral** - Estatísticas e métricas principais
- **Usuários** - Gerenciar usuários, visualizar perfis, alterar roles
- **Produtos** - Visualizar e gerenciar todos os produtos
- **Trocas** - Monitorar e gerenciar propostas de troca
- **Avaliações** - Visualizar todas as avaliações
- **Categorias** - Gerenciar categorias de produtos
- **Estatísticas** - Análise detalhada com gráficos
- **Configurações** - Configurações da plataforma

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Iniciar servidor de produção
npm run start

# Linting
npm run lint

# Banco de dados
npm run db:generate    # Gerar Prisma Client
npm run db:push        # Aplicar schema ao banco
npm run db:migrate     # Criar migration
npm run db:studio      # Abrir Prisma Studio
```

## 🔐 Autenticação

O projeto usa NextAuth com múltiplos provedores:

- **Email/Password** - Autenticação tradicional
- **Google OAuth** - Login com Google
- **GitHub OAuth** - Login com GitHub

## 📧 E-mails

O sistema envia e-mails automáticos para:

- ✅ Boas-vindas (cadastro)
- ✅ Nova proposta de troca
- ✅ Compra finalizada

## 🏆 Sistema de Reputação

- Badges comunitários baseados em ações
- Avaliações e comentários pós-transação
- Sistema de verificação para vendedores confiáveis

## 🚧 Próximos Passos

- [ ] Upload de imagens (Cloudinary/Uploadthing)
- [ ] Sistema de chat interno
- [ ] Notificações em tempo real
- [ ] Filtros avançados de busca
- [ ] Sistema de pagamento
- [ ] Geolocalização para busca por proximidade
- [ ] Dashboard de estatísticas
- [ ] Modo escuro

## 📄 Licença

Este projeto é open source e está disponível sob a licença MIT.

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

## 📞 Suporte

Para dúvidas ou suporte, abra uma issue no repositório.

---

**Construindo um futuro mais sustentável juntos! 🌍**

