import { prisma } from "@/lib/prisma"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MoreVertical, Eye } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"

async function getTrades(searchParams: { status?: string; page?: string }) {
  const status = searchParams.status || undefined
  const page = parseInt(searchParams.page || "1")
  const perPage = 20
  const skip = (page - 1) * perPage

  const where: any = {}
  if (status && status !== "ALL") {
    where.status = status
  }

  const [trades, total] = await Promise.all([
    prisma.trade.findMany({
      where,
      skip,
      take: perPage,
      orderBy: { createdAt: "desc" },
      include: {
        initiator: {
          select: {
            name: true,
            email: true,
          },
        },
        receiver: {
          select: {
            name: true,
            email: true,
          },
        },
        offerItem: {
          select: {
            title: true,
            images: true,
          },
        },
        requestItem: {
          select: {
            title: true,
            images: true,
          },
        },
      },
    }),
    prisma.trade.count({ where }),
  ])

  return {
    trades,
    total,
    pages: Math.ceil(total / perPage),
    currentPage: page,
  }
}

const statusLabels = {
  PENDING: "Pendente",
  ACCEPTED: "Aceita",
  REJECTED: "Rejeitada",
  COMPLETED: "Concluída",
  CANCELLED: "Cancelada",
}

const statusColors = {
  PENDING: "secondary",
  ACCEPTED: "default",
  REJECTED: "destructive",
  COMPLETED: "default",
  CANCELLED: "outline",
} as const

export default async function TrocasPage({
  searchParams,
}: {
  searchParams: { status?: string; page?: string }
}) {
  const data = await getTrades(searchParams)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Trocas</h1>
        <p className="text-muted-foreground">
          Visualize e gerencie todas as trocas da plataforma
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Trocas</CardTitle>
              <CardDescription>
                Total de {data.total} trocas registradas
              </CardDescription>
            </div>
            <Select defaultValue={searchParams.status || "ALL"}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Filtrar status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Todas</SelectItem>
                <SelectItem value="PENDING">Pendentes</SelectItem>
                <SelectItem value="ACCEPTED">Aceitas</SelectItem>
                <SelectItem value="REJECTED">Rejeitadas</SelectItem>
                <SelectItem value="COMPLETED">Concluídas</SelectItem>
                <SelectItem value="CANCELLED">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Proposta</TableHead>
                <TableHead>Iniciador</TableHead>
                <TableHead>Receptor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Criada em</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.trades.length > 0 ? (
                data.trades.map((trade) => (
                  <TableRow key={trade.id}>
                    <TableCell>
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-foreground">
                          {trade.offerItem.title}
                        </p>
                        <p className="text-xs text-muted-foreground">por</p>
                        <p className="text-sm font-medium text-foreground">
                          {trade.requestItem.title}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">
                          {trade.initiator.name || "Anônimo"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {trade.initiator.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">
                          {trade.receiver.name || "Anônimo"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {trade.receiver.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={statusColors[trade.status]}>
                        {statusLabels[trade.status]}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {new Date(trade.createdAt).toLocaleDateString("pt-BR")}
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <Link href={`/dashboard/trocas/${trade.id}`}>
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              Ver detalhes
                            </DropdownMenuItem>
                          </Link>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    Nenhuma troca encontrada
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}


