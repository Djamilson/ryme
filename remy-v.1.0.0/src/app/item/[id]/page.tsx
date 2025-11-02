import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Star, MapPin, Heart, Share2, MessageSquare, CheckCircle } from "lucide-react"
import { prisma } from "@/lib/prisma"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"

async function getItem(id: string) {
  try {
    const item = await prisma.item.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
            rating: true,
            reviewCount: true,
            location: true,
            bio: true,
          },
        },
        category: true,
      },
    })

    if (!item || item.status !== "ACTIVE") {
      return null
    }

    // Increment views
    await prisma.item.update({
      where: { id },
      data: { views: { increment: 1 } },
    })

    return item
  } catch (error) {
    console.error("Error fetching item:", error)
    return null
  }
}

export default async function ItemDetailPage({
  params,
}: {
  params: { id: string }
}) {
  const item = await getItem(params.id)

  if (!item) {
    notFound()
  }

  const price = item.price ? `R$ ${item.price.toFixed(2).replace(".", ",")}` : "Gratuito"
  const conditionLabels = {
    NOVO: "Novo",
    SEMI_NOVO: "Semi-novo",
    USADO: "Usado",
    USADO_COM_DEFEITO: "Usado com defeito",
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="relative aspect-square rounded-xl overflow-hidden bg-muted">
              {item.images[0] ? (
                <Image
                  src={item.images[0]}
                  alt={item.title}
                  fill
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-accent/20 to-success/20" />
              )}
            </div>

            {item.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {item.images.slice(1, 5).map((image, index) => (
                  <div
                    key={index}
                    className="relative aspect-square rounded-lg overflow-hidden bg-muted"
                  >
                    <Image
                      src={image}
                      alt={`${item.title} ${index + 2}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-foreground mb-2">
                    {item.title}
                  </h1>
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <Badge variant="outline">{item.category.name}</Badge>
                    <Badge variant="outline">{conditionLabels[item.condition]}</Badge>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="icon">
                    <Heart className="h-5 w-5" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Share2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <div className="text-4xl font-bold text-accent mb-6">
                {price}
              </div>

              <div className="prose prose-sm max-w-none mb-6">
                <p className="text-foreground whitespace-pre-wrap">{item.description}</p>
              </div>

              <div className="flex flex-col gap-4">
                <Button size="lg" className="w-full">
                  <MessageSquare className="h-5 w-5 mr-2" />
                  Entrar em contato
                </Button>
                {item.availableForTrade && (
                  <Link href={`/trocar/${item.id}`}>
                    <Button size="lg" variant="outline" className="w-full">
                      Propor troca
                    </Button>
                  </Link>
                )}
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Informações do vendedor</CardTitle>
              </CardHeader>
              <CardContent>
                <Link href={`/perfil/${item.user.id}`}>
                  <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
                      {item.user.image ? (
                        <Image
                          src={item.user.image}
                          alt={item.user.name || "Usuário"}
                          width={64}
                          height={64}
                          className="rounded-full"
                        />
                      ) : (
                        <span className="text-xl font-bold text-accent">
                          {(item.user.name || "U")[0].toUpperCase()}
                        </span>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">{item.user.name || "Anônimo"}</h3>
                        {item.user.reviewCount >= 5 && item.user.rating >= 4.5 && (
                          <CheckCircle className="h-4 w-4 text-success" />
                        )}
                      </div>
                      {item.user.rating > 0 && (
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 fill-orangermy text-orangermy" />
                          <span className="text-sm font-semibold">{item.user.rating.toFixed(1)}</span>
                          <span className="text-sm text-muted-foreground">
                            ({item.user.reviewCount} avaliações)
                          </span>
                        </div>
                      )}
                      {item.user.location && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                          <MapPin className="h-3 w-3" />
                          <span>{item.user.location}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Localização</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-muted-foreground" />
                  <span className="text-foreground">{item.location}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


