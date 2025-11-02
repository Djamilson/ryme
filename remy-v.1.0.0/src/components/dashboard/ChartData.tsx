"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface ChartDataProps {
  stats: {
    totalUsers: number
    totalItems: number
    activeItems: number
    totalTrades: number
    pendingTrades: number
    totalReviews: number
    totalRevenue: number
    avgRating: number
  }
}

export function ChartData({ stats }: ChartDataProps) {
  const activeItemsPercentage = stats.totalItems > 0 
    ? (stats.activeItems / stats.totalItems) * 100 
    : 0
  
  const completedTradesPercentage = stats.totalTrades > 0
    ? ((stats.totalTrades - stats.pendingTrades) / stats.totalTrades) * 100
    : 0

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Produtos Ativos</span>
          <span className="font-medium">{activeItemsPercentage.toFixed(1)}%</span>
        </div>
        <Progress value={activeItemsPercentage} className="h-2" />
        <p className="text-xs text-muted-foreground">
          {stats.activeItems} de {stats.totalItems} produtos
        </p>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Trocas Concluídas</span>
          <span className="font-medium">{completedTradesPercentage.toFixed(1)}%</span>
        </div>
        <Progress value={completedTradesPercentage} className="h-2" />
        <p className="text-xs text-muted-foreground">
          {stats.totalTrades - stats.pendingTrades} de {stats.totalTrades} trocas
        </p>
      </div>

      <div className="pt-4 border-t border-border space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Receita Total</span>
          <span className="text-lg font-bold text-success">
            R$ {stats.totalRevenue.toFixed(2).replace(".", ",")}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Avaliação Média</span>
          <span className="text-lg font-bold text-orangermy">
            {stats.avgRating.toFixed(1)} ⭐
          </span>
        </div>
      </div>
    </div>
  )
}


