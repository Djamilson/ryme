"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Repeat, MessageSquare, CheckCircle, XCircle, Clock } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import Image from "next/image"

interface Trade {
  id: string
  status: string
  message: string | null
  offerItem: {
    id: string
    title: string
    images: string[]
    price: number | null
  }
  requestItem: {
    id: string
    title: string
    images: string[]
    price: number | null
  }
  initiator: {
    id: string
    name: string | null
  }
  receiver: {
    id: string
    name: string | null
  }
  createdAt: string
}

export default function MinhasTrocasPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [trades, setTrades] = useState<Trade[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin?callbackUrl=/minhas-trocas")
      return
    }

    if (session) {
      fetchTrades()
    }
  }, [session, status, router])

  const fetchTrades = async () => {
    try {
      const response = await fetch("/api/trades/my-trades")
      if (response.ok) {
        const data = await response.json()
        setTrades(data)
      }
    } catch (error) {
      console.error("Error fetching trades:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleTradeAction = async (tradeId: string, action: "accept" | "reject" | "cancel") => {
    try {
      const response = await fetch(`/api/trades/${tradeId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action,
        }),
      })

      if (response.ok) {
        toast.success(
          action === "accept"
            ? "Troca aceita!"
            : action === "reject"
            ? "Troca rejeitada"
            : "Troca cancelada"
        )
        fetchTrades()
      } else {
        toast.error("Erro ao processar ação")
      }
    } catch (error) {
      toast.error("Erro ao processar ação")
    }
  }

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="text-center">Carregando...</div>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  const statusLabels = {
    PENDING: "Pendente",
    ACCEPTED: "Aceita",
    REJECTED: "Rejeitada",
    COMPLETED: "Concluída",
    CANCELLED: "Cancelada",
  }

  const statusIcons = {
    PENDING: Clock,
    ACCEPTED: CheckCircle,
    REJECTED: XCircle,
    COMPLETED: CheckCircle,
    CANCELLED: XCircle,
  }

  const statusColors = {
    PENDING: "secondary",
    ACCEPTED: "default",
    REJECTED: "destructive",
    COMPLETED: "default",
    CANCELLED: "outline",
  } as const

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-b from-orangermy/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 rounded-lg bg-orangermy/10">
              <Repeat className="h-6 w-6 text-orangermy" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                Minhas trocas
              </h1>
              <p className="text-lg text-muted-foreground">
                Gerencie suas propostas e trocas
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {trades.length > 0 ? (
          <div className="space-y-6">
            {trades.map((trade) => {
              const userId = session.user?.id
              const isInitiator = trade.initiator.id === userId
              const otherUser = isInitiator ? trade.receiver : trade.initiator
              const StatusIcon = statusIcons[trade.status]

              return (
                <Card key={trade.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <StatusIcon
                          className={`h-5 w-5 ${
                            trade.status === "PENDING"
                              ? "text-orangermy"
                              : trade.status === "ACCEPTED" || trade.status === "COMPLETED"
                              ? "text-success"
                              : "text-destructive"
                          }`}
                        />
                        <CardTitle>{statusLabels[trade.status]}</CardTitle>
                      </div>
                      <Badge variant={statusColors[trade.status]}>
                        {statusLabels[trade.status]}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      Com {otherUser.name || "Anônimo"} •{" "}
                      {new Date(trade.createdAt).toLocaleDateString("pt-BR")}
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <h3 className="font-semibold mb-3 text-sm text-muted-foreground">
                          {isInitiator ? "Seu item" : "Item oferecido"}
                        </h3>
                        <Link href={`/item/${trade.offerItem.id}`}>
                          <div className="flex gap-4 cursor-pointer hover:opacity-80 transition-opacity">
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              {trade.offerItem.images[0] ? (
                                <Image
                                  src={trade.offerItem.images[0]}
                                  alt={trade.offerItem.title}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-success/20" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-foreground line-clamp-2">
                                {trade.offerItem.title}
                              </p>
                              {trade.offerItem.price && (
                                <p className="text-sm text-accent font-semibold mt-1">
                                  R$ {trade.offerItem.price.toFixed(2).replace(".", ",")}
                                </p>
                              )}
                            </div>
                          </div>
                        </Link>
                      </div>

                      <div>
                        <h3 className="font-semibold mb-3 text-sm text-muted-foreground">
                          {isInitiator ? "Item desejado" : "Item solicitado"}
                        </h3>
                        <Link href={`/item/${trade.requestItem.id}`}>
                          <div className="flex gap-4 cursor-pointer hover:opacity-80 transition-opacity">
                            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                              {trade.requestItem.images[0] ? (
                                <Image
                                  src={trade.requestItem.images[0]}
                                  alt={trade.requestItem.title}
                                  fill
                                  className="object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-success/20" />
                              )}
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-foreground line-clamp-2">
                                {trade.requestItem.title}
                              </p>
                              {trade.requestItem.price && (
                                <p className="text-sm text-accent font-semibold mt-1">
                                  R$ {trade.requestItem.price.toFixed(2).replace(".", ",")}
                                </p>
                              )}
                            </div>
                          </div>
                        </Link>
                      </div>
                    </div>

                    {trade.message && (
                      <div className="bg-muted rounded-lg p-4 mb-4">
                        <p className="text-sm text-foreground">{trade.message}</p>
                      </div>
                    )}

                    <div className="flex gap-2">
                      {trade.status === "PENDING" && !isInitiator && (
                        <>
                          <Button
                            size="sm"
                            onClick={() => handleTradeAction(trade.id, "accept")}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Aceitar
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => handleTradeAction(trade.id, "reject")}
                          >
                            <XCircle className="h-4 w-4 mr-2" />
                            Rejeitar
                          </Button>
                        </>
                      )}
                      {trade.status === "PENDING" && isInitiator && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleTradeAction(trade.id, "cancel")}
                        >
                          Cancelar proposta
                        </Button>
                      )}
                      <Link href={`/trades/${trade.id}`}>
                        <Button variant="outline" size="sm">
                          <MessageSquare className="h-4 w-4 mr-2" />
                          Ver detalhes
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <Repeat className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">
                Você ainda não tem trocas ou propostas.
              </p>
              <Link href="/trocar">
                <Button>
                  <Repeat className="h-4 w-4 mr-2" />
                  Explorar trocas
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


