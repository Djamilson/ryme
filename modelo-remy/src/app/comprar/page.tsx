import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MapPin, Search, Star, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/ProductCard";

async function getProducts() {
  try {
    const products = await prisma.item.findMany({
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
      orderBy: {
        createdAt: "desc",
      },
      take: 20,
    });
    return products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
}

export default async function ComprarPage() {
  const products = await getProducts();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-to-b from-success-light to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Explore produtos incríveis
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Encontre itens de qualidade de vendedores verificados perto de você
          </p>

          <div className="flex gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Buscar produtos..."
                className="pl-12 h-12 bg-background border-border"
              />
            </div>
            <Button variant="outline" size="lg" className="gap-2">
              <SlidersHorizontal className="h-5 w-5" />
              <span className="hidden md:inline">Filtros</span>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{products.length}</span> produtos encontrados
          </p>
          <select className="text-sm border border-border rounded-lg px-3 py-2 bg-background">
            <option>Mais relevantes</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais próximos</option>
          </select>
        </div>

        {products.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground mb-4">Nenhum produto encontrado ainda.</p>
            <p className="text-sm text-muted-foreground">Seja o primeiro a publicar um produto!</p>
          </div>
        )}
      </div>
    </div>
  );
}


