"use client"

import { formatDistanceToNow } from "date-fns"
import { UserPlus, Package, Repeat } from "lucide-react"
import Link from "next/link"

interface RecentActivityProps {
  users: Array<{
    id: string
    name: string | null
    email: string
    createdAt: Date
  }>
  items: Array<{
    id: string
    title: string
    createdAt: Date
    user: {
      name: string | null
    }
    category: {
      name: string
    }
  }>
  trades: Array<{
    id: string
    status: string
    createdAt: Date
    initiator: {
      name: string | null
    }
    receiver: {
      name: string | null
    }
  }>
}

export function RecentActivity({ users, items, trades }: RecentActivityProps) {
  // Combine and sort activities by date
  const activities = [
    ...users.map((user) => ({
      id: user.id,
      type: "user" as const,
      title: `${user.name || "Usuário"} se cadastrou`,
      description: user.email,
      date: user.createdAt,
      icon: UserPlus,
      href: `/dashboard/usuarios/${user.id}`,
    })),
    ...items.map((item) => ({
      id: item.id,
      type: "item" as const,
      title: item.title,
      description: `Publicado por ${item.user.name || "Anônimo"} • ${item.category.name}`,
      date: item.createdAt,
      icon: Package,
      href: `/dashboard/produtos/${item.id}`,
    })),
    ...trades.map((trade) => ({
      id: trade.id,
      type: "trade" as const,
      title: `Troca entre ${trade.initiator.name || "Anônimo"} e ${trade.receiver.name || "Anônimo"}`,
      description: `Status: ${trade.status}`,
      date: trade.createdAt,
      icon: Repeat,
      href: `/dashboard/trocas/${trade.id}`,
    })),
  ]
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 10)

  return (
    <div className="space-y-4">
      {activities.length > 0 ? (
        activities.map((activity) => {
          const Icon = activity.icon
          return (
            <Link
              key={activity.id}
              href={activity.href}
              className="flex items-start gap-4 p-3 rounded-lg hover:bg-muted transition-colors"
            >
              <div className="p-2 rounded-lg bg-accent/10 flex-shrink-0">
                <Icon className="h-4 w-4 text-accent" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-1">
                  {activity.title}
                </p>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                  {activity.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDistanceToNow(activity.date, {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </Link>
          )
        })
      ) : (
        <p className="text-sm text-muted-foreground text-center py-8">
          Nenhuma atividade recente
        </p>
      )}
    </div>
  )
}

