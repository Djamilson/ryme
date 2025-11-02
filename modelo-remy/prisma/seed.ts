import bcrypt from 'bcryptjs'

import { postgres } from '@shared/infra/prisma/lib/prismaClient'

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...')

  // Limpar dados existentes (opcional - comente se não quiser limpar)
  console.log('🧹 Limpando dados existentes...')
  await postgres.message.deleteMany()
  await postgres.favorite.deleteMany()
  await postgres.review.deleteMany()
  await postgres.trade.deleteMany()
  await postgres.badge.deleteMany()
  await postgres.item.deleteMany()
  await postgres.category.deleteMany()
  await postgres.session.deleteMany()
  await postgres.account.deleteMany()
  await postgres.verificationToken.deleteMany()
  await postgres.user.deleteMany()

  // Criar categorias
  console.log('📦 Criando categorias...')
  const categorias = await Promise.all([
    postgres.category.create({
      data: {
        name: 'Eletrônicos',
        slug: 'eletronicos',
        description: 'Smartphones, notebooks, tablets e acessórios',
        icon: '📱',
      },
    }),
    postgres.category.create({
      data: {
        name: 'Roupas e Acessórios',
        slug: 'roupas-acessorios',
        description: 'Roupas, calçados, bolsas e joias',
        icon: '👕',
      },
    }),
    postgres.category.create({
      data: {
        name: 'Casa e Decoração',
        slug: 'casa-decoracao',
        description: 'Móveis, eletrodomésticos e objetos de decoração',
        icon: '🛋️',
      },
    }),
    postgres.category.create({
      data: {
        name: 'Esportes e Lazer',
        slug: 'esportes-lazer',
        description: 'Equipamentos esportivos, bicicletas e hobbies',
        icon: '⚽',
      },
    }),
    postgres.category.create({
      data: {
        name: 'Livros e Mídia',
        slug: 'livros-midia',
        description: 'Livros, DVDs, CDs e jogos',
        icon: '📚',
      },
    }),
    postgres.category.create({
      data: {
        name: 'Brinquedos e Games',
        slug: 'brinquedos-games',
        description: 'Brinquedos, videogames e consoles',
        icon: '🎮',
      },
    }),
  ])

  // Criar usuários
  console.log('👥 Criando usuários...')
  const hashedPassword = await bcrypt.hash('senha123', 10)

  const usuarios = await Promise.all([
    postgres.user.create({
      data: {
        name: 'João Silva',
        email: 'joao@remy.com',
        password: hashedPassword,
        role: 'ADMIN',
        bio: 'Apaixonado por tecnologia e sustentabilidade',
        location: 'São Paulo, SP',
        phone: '(11) 98765-4321',
        rating: 4.8,
        reviewCount: 15,
        image: 'https://i.pravatar.cc/150?img=12',
      },
    }),
    postgres.user.create({
      data: {
        name: 'Maria Santos',
        email: 'maria@remy.com',
        password: hashedPassword,
        bio: 'Designer e colecionadora de móveis vintage',
        location: 'Rio de Janeiro, RJ',
        phone: '(21) 91234-5678',
        rating: 4.9,
        reviewCount: 23,
        image: 'https://i.pravatar.cc/150?img=47',
      },
    }),
    postgres.user.create({
      data: {
        name: 'Pedro Oliveira',
        email: 'pedro@remy.com',
        password: hashedPassword,
        bio: 'Atleta e entusiasta de esportes',
        location: 'Belo Horizonte, MG',
        rating: 4.5,
        reviewCount: 8,
        image: 'https://i.pravatar.cc/150?img=33',
      },
    }),
    postgres.user.create({
      data: {
        name: 'Ana Costa',
        email: 'ana@remy.com',
        password: hashedPassword,
        bio: 'Estudante e amante de livros',
        location: 'Curitiba, PR',
        rating: 4.7,
        reviewCount: 12,
        image: 'https://i.pravatar.cc/150?img=20',
      },
    }),
    postgres.user.create({
      data: {
        name: 'Carlos Ferreira',
        email: 'carlos@remy.com',
        password: hashedPassword,
        bio: 'Gamer e tech enthusiast',
        location: 'Porto Alegre, RS',
        rating: 4.6,
        reviewCount: 10,
        image: 'https://i.pravatar.cc/150?img=51',
      },
    }),
  ])

  // Criar badges
  console.log('🏅 Criando badges...')
  await Promise.all([
    postgres.badge.create({
      data: {
        type: 'EARLY_ADOPTER',
        userId: usuarios[0].id,
      },
    }),
    postgres.badge.create({
      data: {
        type: 'TRUSTED_SELLER',
        userId: usuarios[0].id,
      },
    }),
    postgres.badge.create({
      data: {
        type: 'ECO_WARRIOR',
        userId: usuarios[1].id,
      },
    }),
    postgres.badge.create({
      data: {
        type: 'TRUSTED_SELLER',
        userId: usuarios[1].id,
      },
    }),
    postgres.badge.create({
      data: {
        type: 'POWER_TRADER',
        userId: usuarios[2].id,
      },
    }),
  ])

  // Criar itens
  console.log('📦 Criando itens...')
  const itens = await Promise.all([
    postgres.item.create({
      data: {
        title: 'iPhone 13 Pro Max 256GB',
        description:
          'iPhone em excelente estado, sem riscos na tela. Inclui caixa, carregador e película já aplicada. Uso cuidadoso, sempre com capa protetora.',
        price: 4500.0,
        images: [
          'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=800',
          'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
        ],
        condition: 'SEMI_NOVO',
        status: 'ACTIVE',
        location: 'São Paulo, SP',
        latitude: -23.5505,
        longitude: -46.6333,
        userId: usuarios[0].id,
        categoryId: categorias[0].id,
        availableForTrade: true,
        views: 156,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Sofá Retrátil 3 Lugares Cinza',
        description:
          'Sofá confortável, pouco usado. Está em ótimo estado, apenas limpo regularmente. Ideal para sala de estar.',
        price: 1200.0,
        images: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
          'https://images.unsplash.com/photo-1493663284031-b7e3aaa3ae44?w=800',
        ],
        condition: 'SEMI_NOVO',
        status: 'ACTIVE',
        location: 'Rio de Janeiro, RJ',
        latitude: -22.9068,
        longitude: -43.1729,
        userId: usuarios[1].id,
        categoryId: categorias[2].id,
        availableForTrade: true,
        views: 89,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Bicicleta Mountain Bike Aro 29',
        description:
          'Bicicleta profissional, muito bem cuidada. Freios em ótimo estado, pneus novos. Ideal para trilhas e ciclismo urbano.',
        price: 1800.0,
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
          'https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=800',
        ],
        condition: 'USADO',
        status: 'ACTIVE',
        location: 'Belo Horizonte, MG',
        latitude: -19.9167,
        longitude: -43.9345,
        userId: usuarios[2].id,
        categoryId: categorias[3].id,
        availableForTrade: true,
        views: 203,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Coleção de Livros de Ficção',
        description:
          'Coleção completa de 15 livros de ficção científica e fantasia. Todos em ótimo estado de conservação.',
        price: 250.0,
        images: [
          'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800',
          'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800',
        ],
        condition: 'USADO',
        status: 'ACTIVE',
        location: 'Curitiba, PR',
        latitude: -25.4284,
        longitude: -49.2733,
        userId: usuarios[3].id,
        categoryId: categorias[4].id,
        availableForTrade: true,
        views: 45,
      },
    }),
    postgres.item.create({
      data: {
        title: 'PlayStation 5 com 2 Controles',
        description:
          'PS5 completo, pouquíssimo uso. Inclui cabo HDMI, cabo de energia e 2 controles DualSense. Console novo de fábrica.',
        price: 3200.0,
        images: [
          'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800',
          'https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800',
        ],
        condition: 'NOVO',
        status: 'ACTIVE',
        location: 'Porto Alegre, RS',
        latitude: -30.0346,
        longitude: -51.2177,
        userId: usuarios[4].id,
        categoryId: categorias[5].id,
        availableForTrade: false,
        views: 312,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Notebook Dell Inspiron 15"',
        description:
          'Notebook i5, 8GB RAM, 256GB SSD. Em excelente estado, sem marcas de uso. Ideal para trabalho e estudos.',
        price: 2200.0,
        images: [
          'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
        ],
        condition: 'SEMI_NOVO',
        status: 'ACTIVE',
        location: 'São Paulo, SP',
        latitude: -23.5505,
        longitude: -46.6333,
        userId: usuarios[0].id,
        categoryId: categorias[0].id,
        availableForTrade: true,
        views: 127,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Camiseta Nike Original',
        description:
          'Camiseta esportiva Nike, tamanho M. Nova com etiqueta. Material tecnológico para atividades físicas.',
        price: 80.0,
        images: [
          'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
        ],
        condition: 'NOVO',
        status: 'ACTIVE',
        location: 'Rio de Janeiro, RJ',
        latitude: -22.9068,
        longitude: -43.1729,
        userId: usuarios[1].id,
        categoryId: categorias[1].id,
        availableForTrade: true,
        views: 34,
      },
    }),
    postgres.item.create({
      data: {
        title: 'Mesa de Jantar para 6 Lugares',
        description:
          'Mesa de madeira maciça, estilo rústico. Acompanha 6 cadeiras. Em bom estado, apenas alguns riscos leves.',
        price: 800.0,
        images: [
          'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?w=800',
        ],
        condition: 'USADO',
        status: 'SOLD',
        location: 'Belo Horizonte, MG',
        latitude: -19.9167,
        longitude: -43.9345,
        userId: usuarios[2].id,
        categoryId: categorias[2].id,
        availableForTrade: false,
        views: 98,
      },
    }),
  ])

  // Criar trades
  console.log('🤝 Criando trades...')
  const trades = await Promise.all([
    postgres.trade.create({
      data: {
        status: 'PENDING',
        message: 'Olá! Tenho interesse em trocar meu iPhone pelo seu PlayStation. O que acha?',
        initiatorId: usuarios[4].id,
        receiverId: usuarios[0].id,
        offerItemId: itens[4].id, // PS5
        requestItemId: itens[0].id, // iPhone
      },
    }),
    postgres.trade.create({
      data: {
        status: 'ACCEPTED',
        message: 'Gostaria de trocar minha bicicleta pela sua coleção de livros.',
        initiatorId: usuarios[3].id,
        receiverId: usuarios[2].id,
        offerItemId: itens[3].id, // Livros
        requestItemId: itens[2].id, // Bicicleta
      },
    }),
    postgres.trade.create({
      data: {
        status: 'COMPLETED',
        message: 'Interesse em trocar o sofá pelo notebook.',
        initiatorId: usuarios[0].id,
        receiverId: usuarios[1].id,
        offerItemId: itens[5].id, // Notebook
        requestItemId: itens[1].id, // Sofá
        completedAt: new Date(),
      },
    }),
  ])

  // Criar reviews
  console.log('⭐ Criando reviews...')
  await Promise.all([
    postgres.review.create({
      data: {
        rating: 5,
        comment: 'Excelente vendedor! Produto exatamente como descrito e entrega rápida.',
        reviewerId: usuarios[1].id,
        revieweeId: usuarios[0].id,
        tradeId: trades[2].id,
      },
    }),
    postgres.review.create({
      data: {
        rating: 5,
        comment: 'Ótima experiência! Recomendo.',
        reviewerId: usuarios[0].id,
        revieweeId: usuarios[1].id,
        tradeId: trades[2].id,
      },
    }),
    postgres.review.create({
      data: {
        rating: 4,
        comment: 'Bom atendimento, mas demorou um pouco para responder.',
        reviewerId: usuarios[2].id,
        revieweeId: usuarios[3].id,
        tradeId: trades[1].id,
      },
    }),
    postgres.review.create({
      data: {
        rating: 5,
        comment: 'Transação perfeita! Muito satisfeito.',
        reviewerId: usuarios[3].id,
        revieweeId: usuarios[2].id,
        tradeId: trades[1].id,
      },
    }),
  ])

  // Criar favorites
  console.log('❤️ Criando favoritos...')
  await Promise.all([
    postgres.favorite.create({
      data: {
        userId: usuarios[1].id,
        itemId: itens[0].id,
      },
    }),
    postgres.favorite.create({
      data: {
        userId: usuarios[2].id,
        itemId: itens[0].id,
      },
    }),
    postgres.favorite.create({
      data: {
        userId: usuarios[3].id,
        itemId: itens[4].id,
      },
    }),
    postgres.favorite.create({
      data: {
        userId: usuarios[0].id,
        itemId: itens[2].id,
      },
    }),
  ])

  // Criar messages
  console.log('💬 Criando mensagens...')
  await Promise.all([
    postgres.message.create({
      data: {
        content: 'Olá! Tenho interesse no seu iPhone. Está ainda disponível?',
        senderId: usuarios[1].id,
        tradeId: trades[0].id,
        read: false,
      },
    }),
    postgres.message.create({
      data: {
        content: 'Sim, ainda está disponível! Podemos negociar.',
        senderId: usuarios[0].id,
        tradeId: trades[0].id,
        read: true,
      },
    }),
    postgres.message.create({
      data: {
        content: 'Perfeito! Quando podemos combinar a troca?',
        senderId: usuarios[1].id,
        tradeId: trades[0].id,
        read: false,
      },
    }),
  ])

  console.log('✅ Seed concluído com sucesso!')
  console.log(`📊 Resumo:`)
  console.log(`   - ${categorias.length} categorias criadas`)
  console.log(`   - ${usuarios.length} usuários criados`)
  console.log(`   - ${itens.length} itens criados`)
  console.log(`   - ${trades.length} trades criados`)
}

main()
  .catch((e) => {
    console.error('❌ Erro ao executar seed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await postgres.$disconnect()
  })

