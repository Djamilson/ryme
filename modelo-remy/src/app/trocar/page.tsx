import { Navbar } from "@/components/Navbar";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Repeat, MessageSquare } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

async function getItemsForTrade() {
  try {
    const items = await prisma.item.findMany({
      where: {
        status: "ACTIVE",
        availableForTrade: true,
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
      orderBy: {
        createdAt: "desc",
      },
      take: 20,
    });
    return items;
  } catch (error) {
    console.error("Error fetching trade items:", error);
    return [];
  }
}

export default async function TrocarPage() {
  const items = await getItemsForTrade();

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
                Trocar produtos
              </h1>
              <p className="text-lg text-muted-foreground">
                Troque seus itens diretamente com outros membros da comunidade
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 mt-6">
            <Badge variant="outline" className="px-4 py-2">
              Todos os itens
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Eletrônicos
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Moda
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Livros
            </Badge>
            <Badge variant="outline" className="px-4 py-2">
              Ferramentas
            </Badge>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {items.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">{items.length}</span> itens disponíveis para troca
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {items.map((item) => (
                <div key={item.id} className="relative">
                  <ProductCard product={item} />
                  <Link href={`/trocar/${item.id}`}>
                    <Button className="w-full mt-2" variant="outline">
                      <MessageSquare className="h-4 w-4 mr-2" />
                      Propor troca
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <Repeat className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground mb-4">Nenhum item disponível para troca ainda.</p>
            <p className="text-sm text-muted-foreground">Seja o primeiro a disponibilizar um item para troca!</p>
          </div>
        )}

        <div className="mt-12 bg-card rounded-xl p-8 border border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">
              Como funciona a troca?
            </h2>
            <div className="grid md:grid-cols-3 gap-6 mt-8 text-left">
              <div>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                  <span className="text-accent font-bold">1</span>
                </div>
                <h3 className="font-semibold mb-2">Encontre um item</h3>
                <p className="text-sm text-muted-foreground">
                  Explore produtos disponíveis para troca e encontre algo que te interesse
                </p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                  <span className="text-accent font-bold">2</span>
                </div>
                <h3 className="font-semibold mb-2">Proponha uma troca</h3>
                <p className="text-sm text-muted-foreground">
                  Selecione um dos seus itens e envie uma proposta de troca personalizada
                </p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center mb-3">
                  <span className="text-accent font-bold">3</span>
                </div>
                <h3 className="font-semibold mb-2">Combine e troque</h3>
                <p className="text-sm text-muted-foreground">
                  Após aceitação, combine local e horário para realizar a troca pessoalmente
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


