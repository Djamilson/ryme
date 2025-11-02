import { Navbar } from "@/components/Navbar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Heart, MapPin, Search, Star, Repeat } from "lucide-react";

const tradeProducts = [
  {
    id: 1,
    title: "Violão Yamaha C40",
    wantedItem: "Teclado musical",
    location: "São Paulo, SP",
    distance: "1.5 km",
    rating: 4.9,
    seller: "Marcos Vieira",
    verified: true,
  },
  {
    id: 2,
    title: "Kit Ferramentas Bosch",
    wantedItem: "Furadeira elétrica",
    location: "Campinas, SP",
    distance: "2.3 km",
    rating: 4.8,
    seller: "Sandra Alves",
    verified: true,
  },
  {
    id: 3,
    title: "Livros de Programação (10un)",
    wantedItem: "Livros de Design",
    location: "Belo Horizonte, MG",
    distance: "3.1 km",
    rating: 5.0,
    seller: "Felipe Souza",
    verified: false,
  },
  {
    id: 4,
    title: "Patins Inline Profissional",
    wantedItem: "Skate longboard",
    location: "Curitiba, PR",
    distance: "1.2 km",
    rating: 4.7,
    seller: "Camila Ferreira",
    verified: true,
  },
  {
    id: 5,
    title: "Máquina de Café Nespresso",
    wantedItem: "Liquidificador industrial",
    location: "Porto Alegre, RS",
    distance: "4.5 km",
    rating: 4.9,
    seller: "Roberto Lima",
    verified: true,
  },
  {
    id: 6,
    title: "Console Xbox One S",
    wantedItem: "PlayStation 4",
    location: "Fortaleza, CE",
    distance: "2.8 km",
    rating: 4.6,
    seller: "Larissa Martins",
    verified: true,
  },
];

const Trocar = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-to-b from-accent-secondary/10 to-background py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent mb-4">
              <Repeat className="h-4 w-4" />
              Economia colaborativa
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Troque com a comunidade
            </h1>
            <p className="text-lg text-muted-foreground">
              Conecte-se com outras pessoas e troque itens diretamente, sem precisar gastar
            </p>
          </div>

          <div className="mt-8">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Buscar itens para troca..."
                className="pl-12 h-12 bg-background border-border"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="bg-gradient-to-r from-accent/5 via-accent-secondary/5 to-success/5 rounded-xl border border-accent/20 p-6 mb-8">
          <h3 className="font-semibold text-foreground mb-2">Como funciona a troca?</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                1
              </div>
              <div>
                <p className="font-medium text-foreground">Encontre um item</p>
                <p className="text-muted-foreground">Navegue pelos produtos disponíveis para troca</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                2
              </div>
              <div>
                <p className="font-medium text-foreground">Faça sua proposta</p>
                <p className="text-muted-foreground">Selecione o que você tem para oferecer</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-white text-xs font-bold">
                3
              </div>
              <div>
                <p className="font-medium text-foreground">Combine e troque</p>
                <p className="text-muted-foreground">Converse e combine os detalhes da troca</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">{tradeProducts.length}</span> itens disponíveis para troca
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tradeProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-card rounded-xl overflow-hidden border border-border hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div className="relative aspect-square bg-muted overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-secondary/10 to-accent/10"></div>
                <button className="absolute top-3 right-3 p-2 rounded-full bg-background/90 hover:bg-background transition-colors z-10">
                  <Heart className="h-4 w-4 text-foreground hover:text-accent transition-colors" />
                </button>
                {product.verified && (
                  <Badge className="absolute top-3 left-3 bg-success text-white border-0">
                    ✓ Verificado
                  </Badge>
                )}
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border border-border">
                    <div className="flex items-center gap-2 text-xs">
                      <Repeat className="h-3 w-3 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">Procura:</span>
                      <span className="font-medium text-foreground line-clamp-1">{product.wantedItem}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-foreground group-hover:text-accent transition-colors line-clamp-2 mb-3">
                  {product.title}
                </h3>

                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                  <MapPin className="h-3 w-3" />
                  <span>{product.distance}</span>
                  <span className="mx-1">•</span>
                  <span className="line-clamp-1">{product.location}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-border mb-3">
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

                <Button variant="default" size="sm" className="w-full">
                  Propor troca
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Trocar;
