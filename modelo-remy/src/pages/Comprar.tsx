import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MapPin, Search, Star, SlidersHorizontal } from "lucide-react";

const allProducts = [
  {
    id: 1,
    title: "iPhone 13 Pro Max 256GB",
    price: "R$ 3.299",
    location: "São Paulo, SP",
    distance: "1.2 km",
    rating: 4.9,
    seller: "Carlos Eduardo",
    verified: true,
  },
  {
    id: 2,
    title: "MacBook Air M1 2020",
    price: "R$ 4.599",
    location: "Rio de Janeiro, RJ",
    distance: "3.5 km",
    rating: 5.0,
    seller: "Juliana Mendes",
    verified: true,
  },
  {
    id: 3,
    title: "PlayStation 5 Digital",
    price: "R$ 2.899",
    location: "Brasília, DF",
    distance: "2.1 km",
    rating: 4.8,
    seller: "Rafael Costa",
    verified: true,
  },
  {
    id: 4,
    title: "Cadeira Gamer DXRacer",
    price: "R$ 899",
    location: "Curitiba, PR",
    distance: "4.2 km",
    rating: 4.7,
    seller: "Amanda Silva",
    verified: false,
  },
  {
    id: 5,
    title: "Monitor LG UltraWide 29",
    price: "R$ 1.199",
    location: "Porto Alegre, RS",
    distance: "1.8 km",
    rating: 4.9,
    seller: "Bruno Oliveira",
    verified: true,
  },
  {
    id: 6,
    title: "Kindle Paperwhite 10ª Geração",
    price: "R$ 399",
    location: "Fortaleza, CE",
    distance: "5.5 km",
    rating: 4.6,
    seller: "Patricia Rocha",
    verified: true,
  },
  {
    id: 7,
    title: "Apple Watch Series 7",
    price: "R$ 1.799",
    location: "Recife, PE",
    distance: "2.9 km",
    rating: 4.8,
    seller: "Lucas Fernandes",
    verified: true,
  },
  {
    id: 8,
    title: "Teclado Mecânico Keychron K2",
    price: "R$ 549",
    location: "Salvador, BA",
    distance: "3.3 km",
    rating: 4.9,
    seller: "Fernanda Lima",
    verified: false,
  },
];

const Comprar = () => {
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
            <span className="font-semibold text-foreground">{allProducts.length}</span> produtos encontrados
          </p>
          <select className="text-sm border border-border rounded-lg px-3 py-2 bg-background">
            <option>Mais relevantes</option>
            <option>Menor preço</option>
            <option>Maior preço</option>
            <option>Mais próximos</option>
          </select>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-square bg-muted overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-success/5"></div>
                <button className="absolute top-3 right-3 p-2 rounded-full bg-background/90 hover:bg-background transition-colors z-10">
                  <Heart className="h-4 w-4 text-foreground hover:text-accent transition-colors" />
                </button>
                {product.verified && (
                  <Badge className="absolute top-3 left-3 bg-success text-white border-0">
                    ✓ Verificado
                  </Badge>
                )}
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-2">
                  {product.title}
                </h3>

                <div className="text-2xl font-bold text-accent mb-3">
                  {product.price}
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3" />
                  <span>{product.distance}</span>
                  <span className="mx-1">•</span>
                  <span className="line-clamp-1">{product.location}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 rounded-full bg-accent/20"></div>
                    <span className="text-xs font-medium text-foreground line-clamp-1">
                      {product.seller}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-orangermy text-orangermy" />
                    <span className="text-xs font-semibold text-foreground">{product.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comprar;
