import { Button } from "@/components/ui/button";
import { Heart, Leaf, Users } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-background via-success-light to-background py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-sm font-medium text-success">
              <Leaf className="h-4 w-4" />
              Marketplace Sustentável
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
              Compre, venda e troque com{" "}
              <span className="text-accent">confiança</span>
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl">
              Descubra produtos usados de qualidade, conecte-se com pessoas da sua comunidade e faça parte da economia circular.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/comprar">
                <Button variant="default" size="lg">
                  Começar a comprar
                </Button>
              </Link>
              <Link to="/vender">
                <Button variant="outline" size="lg">
                  Vender agora
                </Button>
              </Link>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div className="flex items-center gap-2">
                <Users className="h-5 w-5 text-accent" />
                <div>
                  <div className="text-2xl font-bold text-foreground">12k+</div>
                  <div className="text-sm text-muted-foreground">Membros ativos</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-success" fill="currentColor" />
                <div>
                  <div className="text-2xl font-bold text-foreground">50k+</div>
                  <div className="text-sm text-muted-foreground">Trocas realizadas</div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative aspect-square rounded-3xl bg-gradient-to-br from-accent/20 to-success/20 p-8">
              <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
              <div className="relative h-full flex items-center justify-center">
                <div className="grid grid-cols-2 gap-4 w-full max-w-md">
                  <div className="bg-card rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow">
                    <div className="aspect-square bg-muted rounded-lg mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                  <div className="bg-card rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow mt-8">
                    <div className="aspect-square bg-muted rounded-lg mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                  <div className="bg-card rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow -mt-4">
                    <div className="aspect-square bg-muted rounded-lg mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                  <div className="bg-card rounded-xl shadow-md p-4 hover:shadow-lg transition-shadow mt-4">
                    <div className="aspect-square bg-muted rounded-lg mb-2"></div>
                    <div className="h-3 bg-muted rounded w-3/4 mb-1"></div>
                    <div className="h-3 bg-muted rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
