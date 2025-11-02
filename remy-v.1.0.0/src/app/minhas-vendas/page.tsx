"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Eye, Heart, Pencil, Pause, Trash2, Plus } from "lucide-react"
import Link from "next/link"
import { toast } from "sonner"
import Image from "next/image"

interface Item {
  id: string
  title: string
  price: number | null
  images: string[]
  status: string
  views: number
  _count: {
    favorites: number
  }
  createdAt: string
}

export default function MinhasVendasPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin?callbackUrl=/minhas-vendas")
      return
    }

    if (session) {
      fetchItems()
    }
  }, [session, status, router])

  const fetchItems = async () => {
    try {
      const response = await fetch("/api/items/my-items")
      if (response.ok) {
        const data = await response.json()
        setItems(data)
      }
    } catch (error) {
      console.error("Error fetching items:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (itemId: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/items/${itemId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      })

      if (response.ok) {
        toast.success("Status atualizado com sucesso!")
        fetchItems()
      } else {
        toast.error("Erro ao atualizar status")
      }
    } catch (error) {
      toast.error("Erro ao atualizar status")
    }
  }

  const handleDelete = async (itemId: string) => {
    if (!confirm("Tem certeza que deseja excluir este anúncio?")) return

    try {
      const response = await fetch(`/api/items/${itemId}`, {
        method: "DELETE",
      })

      if (response.ok) {
        toast.success("Anúncio excluído com sucesso!")
        fetchItems()
      } else {
        toast.error("Erro ao excluir anúncio")
      }
    } catch (error) {
      toast.error("Erro ao excluir anúncio")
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

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-to-b from-success-light to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                Minhas vendas
              </h1>
              <p className="text-lg text-muted-foreground">
                Gerencie seus anúncios e acompanhe o desempenho
              </p>
            </div>
            <Link href="/vender">
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Novo anúncio
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {items.length > 0 ? (
          <div className="grid gap-6">
            {items.map((item) => (
              <Card key={item.id}>
                <CardContent className="p-6">
                  <div className="flex gap-6">
                    <div className="relative w-32 h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      {item.images[0] ? (
                        <Image
                          src={item.images[0]}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-accent/20 to-success/20" />
                      )}
                    </div>

                    <div className="flex-1 space-y-4">
                      <div>
                        <div className="flex items-start justify-between mb-2">
                          <Link href={`/item/${item.id}`}>
                            <h3 className="text-xl font-semibold text-foreground hover:text-accent transition-colors">
                              {item.title}
                            </h3>
                          </Link>
                          <Badge
                            variant={
                              item.status === "ACTIVE"
                                ? "default"
                                : item.status === "PAUSED"
                                ? "secondary"
                                : "outline"
                            }
                          >
                            {item.status === "ACTIVE"
                              ? "Ativo"
                              : item.status === "PAUSED"
                              ? "Pausado"
                              : item.status === "SOLD"
                              ? "Vendido"
                              : "Removido"}
                          </Badge>
                        </div>
                        <p className="text-2xl font-bold text-accent">
                          {item.price ? `R$ ${item.price.toFixed(2).replace(".", ",")}` : "Gratuito"}
                        </p>
                      </div>

                      <div className="flex items-center gap-6 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          <span>{item.views} visualizações</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Heart className="h-4 w-4" />
                          <span>{item._count.favorites} favoritos</span>
                        </div>
                        <span className="text-xs">
                          Publicado em {new Date(item.createdAt).toLocaleDateString("pt-BR")}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <Link href={`/item/${item.id}/edit`}>
                          <Button variant="outline" size="sm">
                            <Pencil className="h-4 w-4 mr-2" />
                            Editar
                          </Button>
                        </Link>
                        {item.status === "ACTIVE" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(item.id, "PAUSED")}
                          >
                            <Pause className="h-4 w-4 mr-2" />
                            Pausar
                          </Button>
                        )}
                        {item.status === "PAUSED" && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleStatusChange(item.id, "ACTIVE")}
                          >
                            Retomar
                          </Button>
                        )}
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Excluir
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground mb-4">Você ainda não tem anúncios publicados.</p>
              <Link href="/vender">
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Criar primeiro anúncio
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}


