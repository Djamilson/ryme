import { prisma } from "@/lib/prisma"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartData } from "@/components/dashboard/ChartData"

async function getStatistics() {
  const [
    totalUsers,
    totalItems,
    activeItems,
    totalTrades,
    completedTrades,
    totalReviews,
    soldItems,
    allReviews,
    categoriesWithItems,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.item.count(),
    prisma.item.count({ where: { status: "ACTIVE" } }),
    prisma.trade.count(),
    prisma.trade.count({ where: { status: "COMPLETED" } }),
    prisma.review.count(),
    prisma.item.findMany({
      where: { status: "SOLD" },
      select: { price: true },
    }),
    prisma.review.findMany({
      select: { rating: true },
    }),
    prisma.category.findMany({
      include: {
        _count: {
          select: {
            items: true,
          },
        },
      },
    }),
  ])

  const totalRevenue = soldItems.reduce((sum, item) => sum + (item.price || 0), 0)
  const avgRating =
    allReviews.length > 0
      ? allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length
      : 0

  return {
    totalUsers,
    totalItems,
    activeItems,
    totalTrades,
    completedTrades,
    totalReviews,
    totalRevenue,
    avgRating,
    categoriesWithItems,
  }
}

export default async function EstatisticasPage() {
  const stats = await getStatistics()

  const statsData = {
    totalUsers: stats.totalUsers,
    totalItems: stats.totalItems,
    activeItems: stats.activeItems,
    totalTrades: stats.totalTrades,
    pendingTrades: stats.totalTrades - stats.completedTrades,
    totalReviews: stats.totalReviews,
    totalRevenue: stats.totalRevenue,
    avgRating: stats.avgRating,
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Estatísticas</h1>
        <p className="text-muted-foreground">
          Análise detalhada da plataforma ReMy
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total de Usuários</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.totalUsers}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Membros cadastrados
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Produtos Ativos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.activeItems}</div>
            <p className="text-xs text-muted-foreground mt-1">
              de {stats.totalItems} totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Trocas Concluídas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{stats.completedTrades}</div>
            <p className="text-xs text-muted-foreground mt-1">
              de {stats.totalTrades} totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-success">
              R$ {stats.totalRevenue.toFixed(2).replace(".", ",")}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              Produtos vendidos
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Métricas Principais</CardTitle>
            <CardDescription>Indicadores de desempenho</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartData stats={statsData} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Produtos por Categoria</CardTitle>
            <CardDescription>Distribuição de produtos</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.categoriesWithItems.map((category) => {
                const percentage =
                  stats.totalItems > 0
                    ? (category._count.items / stats.totalItems) * 100
                    : 0

                return (
                  <div key={category.id} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium">{category.name}</span>
                      <span className="text-muted-foreground">
                        {category._count.items} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


