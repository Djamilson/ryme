import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, Package, Repeat, TrendingUp, DollarSign, Star, MessageSquare } from "lucide-react"
import { DashboardStats } from "@/components/dashboard/DashboardStats"
import { RecentActivity } from "@/components/dashboard/RecentActivity"
import { ChartData } from "@/components/dashboard/ChartData"

async function getDashboardData() {
  try {
    const [
      totalUsers,
      totalItems,
      activeItems,
      totalTrades,
      pendingTrades,
      totalReviews,
      recentUsers,
      recentItems,
      recentTrades,
    ] = await Promise.all([
      prisma.user.count(),
      prisma.item.count(),
      prisma.item.count({ where: { status: "ACTIVE" } }),
      prisma.trade.count(),
      prisma.trade.count({ where: { status: "PENDING" } }),
      prisma.review.count(),
      prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
        },
      }),
      prisma.item.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          user: {
            select: {
              name: true,
            },
          },
          category: true,
        },
      }),
      prisma.trade.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        include: {
          initiator: {
            select: {
              name: true,
            },
          },
          receiver: {
            select: {
              name: true,
            },
          },
        },
      }),
    ])

    // Calculate total revenue (sum of sold items with price)
    const soldItems = await prisma.item.findMany({
      where: { status: "SOLD" },
      select: { price: true },
    })
    const totalRevenue = soldItems.reduce((sum, item) => sum + (item.price || 0), 0)

    // Calculate average rating
    const allReviews = await prisma.review.findMany({
      select: { rating: true },
    })
    const avgRating =
      allReviews.length > 0
        ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
        : 0

    return {
      stats: {
        totalUsers,
        totalItems,
        activeItems,
        totalTrades,
        pendingTrades,
        totalReviews,
        totalRevenue,
        avgRating,
      },
      recentUsers,
      recentItems,
      recentTrades,
    }
  } catch (error) {
    console.error("Error fetching dashboard data:", error)
    return {
      stats: {
        totalUsers: 0,
        totalItems: 0,
        activeItems: 0,
        totalTrades: 0,
        pendingTrades: 0,
        totalReviews: 0,
        totalRevenue: 0,
        avgRating: 0,
      },
      recentUsers: [],
      recentItems: [],
      recentTrades: [],
    }
  }
}

export default async function DashboardPage() {
  const data = await getDashboardData()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Visão Geral</h1>
        <p className="text-muted-foreground">
          Acompanhe o desempenho da plataforma ReMy
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground">
              Membros cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Produtos Ativos</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.stats.activeItems}</div>
            <p className="text-xs text-muted-foreground">
              de {data.stats.totalItems} totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trocas Pendentes</CardTitle>
            <Repeat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{data.stats.pendingTrades}</div>
            <p className="text-xs text-muted-foreground">
              de {data.stats.totalTrades} totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avaliação Média</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {data.stats.avgRating.toFixed(1)}
            </div>
            <p className="text-xs text-muted-foreground">
              de {data.stats.totalReviews} avaliações
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Atividade Recente</CardTitle>
            <CardDescription>Últimas ações na plataforma</CardDescription>
          </CardHeader>
          <CardContent>
            <RecentActivity
              users={data.recentUsers}
              items={data.recentItems}
              trades={data.recentTrades}
            />
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Estatísticas</CardTitle>
            <CardDescription>Resumo de métricas importantes</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartData stats={data.stats} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


