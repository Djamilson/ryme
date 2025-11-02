import { Navbar } from "@/components/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, CheckCircle, Award } from "lucide-react"
import { prisma } from "@/lib/prisma"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ProductCard } from "@/components/ProductCard"
import { Card } from "@/components/ui/card"

async function getUser(id: string) {
  try {
    const user = await prisma.user.findUnique({
      where: { id },
      include: {
        items: {
          where: {
            status: "ACTIVE",
          },
          include: {
            user: {
              select: {
                id: true,
                name: true,
                image: true,
                rating: true,
                reviewCount: true,
              },
            },
            category: true,
            _count: {
              select: {
                favorites: true,
              },
            },
          },
          take: 6,
        },
        badges: {
          orderBy: {
            earnedAt: "desc",
          },
        },
        _count: {
          select: {
            items: true,
            reviewsReceived: true,
          },
        },
      },
    })

    if (!user) {
      return null
    }

    // Calculate average rating
    const reviews = await prisma.review.findMany({
      where: { revieweeId: id },
      select: { rating: true },
    })

    const avgRating =
      reviews.length > 0
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
        : 0

    return {
      ...user,
      calculatedRating: avgRating,
      reviewCount: reviews.length,
    }
  } catch (error) {
    console.error("Error fetching user:", error)
    return null
  }
}

const badgeLabels = {
  EARLY_ADOPTER: "Early Adopter",
  TRUSTED_SELLER: "Vendedor Confiável",
  ECO_WARRIOR: "Guerreiro Ecológico",
  COMMUNITY_HERO: "Herói da Comunidade",
  POWER_TRADER: "Troca Poderosa",
}

const badgeColors = {
  EARLY_ADOPTER: "bg-blue-500/10 text-blue-600",
  TRUSTED_SELLER: "bg-success/10 text-success",
  ECO_WARRIOR: "bg-green-500/10 text-green-600",
  COMMUNITY_HERO: "bg-accent/10 text-accent",
  POWER_TRADER: "bg-orangermy/10 text-orangermy",
}

export default async function ProfilePage({
  params,
}: {
  params: { id: string }
}) {
  const user = await getUser(params.id)

  if (!user) {
    notFound()
  }

  const verified = user.reviewCount >= 5 && user.calculatedRating >= 4.5

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-b from-success-light to-background py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0">
              {user.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "Usuário"}
                  width={96}
                  height={96}
                  className="rounded-full"
                />
              ) : (
                <span className="text-3xl font-bold text-accent">
                  {(user.name || "U")[0].toUpperCase()}
                </span>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-4xl font-bold text-foreground">
                  {user.name || "Anônimo"}
                </h1>
                {verified && (
                  <CheckCircle className="h-6 w-6 text-success" />
                )}
              </div>
              {user.bio && (
                <p className="text-muted-foreground mb-4">{user.bio}</p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                {user.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>{user.location}</span>
                  </div>
                )}
                {user.calculatedRating > 0 && (
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-orangermy text-orangermy" />
                    <span className="font-semibold text-foreground">
                      {user.calculatedRating.toFixed(1)}
                    </span>
                    <span>({user.reviewCount} avaliações)</span>
                  </div>
                )}
                <div>
                  <span className="font-semibold text-foreground">
                    {user._count.items}
                  </span>{" "}
                  {user._count.items === 1 ? "anúncio" : "anúncios"}
                </div>
              </div>
            </div>
          </div>

          {user.badges.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {user.badges.map((badge) => (
                <Badge
                  key={badge.id}
                  className={`${badgeColors[badge.type]} border-0`}
                >
                  <Award className="h-3 w-3 mr-1" />
                  {badgeLabels[badge.type]}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {user.items.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-foreground">
                Produtos publicados
              </h2>
              <Link href={`/comprar?userId=${user.id}`}>
                <Button variant="outline">Ver todos</Button>
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {user.items.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">
                Este usuário ainda não publicou produtos.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

