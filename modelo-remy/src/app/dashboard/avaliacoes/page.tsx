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
import { Star } from "lucide-react"

async function getReviews() {
  const reviews = await prisma.review.findMany({
    take: 50,
    orderBy: { createdAt: "desc" },
    include: {
      reviewer: {
        select: {
          name: true,
          email: true,
        },
      },
      reviewee: {
        select: {
          name: true,
          email: true,
        },
      },
    },
  })

  return reviews
}

export default async function AvaliacoesPage() {
  const reviews = await getReviews()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Gerenciar Avaliações</h1>
        <p className="text-muted-foreground">
          Visualize todas as avaliações realizadas na plataforma
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Avaliações</CardTitle>
          <CardDescription>
            Total de {reviews.length} avaliações cadastradas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Avaliador</TableHead>
                <TableHead>Avaliado</TableHead>
                <TableHead>Nota</TableHead>
                <TableHead>Comentário</TableHead>
                <TableHead>Data</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {reviews.length > 0 ? (
                reviews.map((review) => (
                  <TableRow key={review.id}>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">
                          {review.reviewer.name || "Anônimo"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {review.reviewer.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p className="text-sm font-medium">
                          {review.reviewee.name || "Anônimo"}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {review.reviewee.email}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "fill-orangermy text-orangermy"
                                : "text-muted-foreground"
                            }`}
                          />
                        ))}
                        <span className="ml-2 text-sm font-medium">
                          {review.rating}/5
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {review.comment || "Sem comentário"}
                      </p>
                    </TableCell>
                    <TableCell>
                      {new Date(review.createdAt).toLocaleDateString("pt-BR")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    Nenhuma avaliação encontrada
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


