import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { CategoryGrid } from "@/components/CategoryGrid";
import { FeaturedProducts } from "@/components/FeaturedProducts";
import { Button } from "@/components/ui/button";
import { Leaf, Users, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <CategoryGrid />
      <FeaturedProducts />
      
      <section className="py-20 bg-gradient-to-br from-success-light via-background to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Por que escolher a ReMy?
            </h2>
            <p className="text-lg text-muted-foreground">
              Muito mais que um marketplace, somos uma comunidade comprometida com a sustentabilidade
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-success/10 w-fit mb-4">
                <Leaf className="h-6 w-6 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Sustentável
              </h3>
              <p className="text-muted-foreground">
                Reduza o desperdício e promova a economia circular comprando e vendendo produtos usados
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-accent/10 w-fit mb-4">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Comunidade
              </h3>
              <p className="text-muted-foreground">
                Conecte-se com pessoas da sua região e construa relações de confiança
              </p>
            </div>

            <div className="bg-card rounded-xl p-8 border border-border hover:shadow-lg transition-shadow">
              <div className="p-3 rounded-lg bg-orangermy/10 w-fit mb-4">
                <Shield className="h-6 w-6 text-orangermy" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Confiável
              </h3>
              <p className="text-muted-foreground">
                Sistema de reputação e avaliações garantem segurança em todas as transações
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-accent to-accent-hover">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para começar?
          </h2>
          <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já estão transformando o consumo
          </p>
          <Link href="/auth/signin">
            <Button variant="secondary" size="lg" className="bg-white text-accent hover:bg-white/90">
              Criar conta gratuita
            </Button>
          </Link>
        </div>
      </section>

      <footer className="bg-foreground text-background py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ReMy</h3>
              <p className="text-sm text-background/70">
                Marketplace social sustentável para compra, venda e troca de produtos usados.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Explorar</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="/comprar" className="hover:text-background transition-colors">Comprar</Link></li>
                <li><Link href="/vender" className="hover:text-background transition-colors">Vender</Link></li>
                <li><Link href="/trocar" className="hover:text-background transition-colors">Trocar</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="#" className="hover:text-background transition-colors">Central de ajuda</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">Segurança</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">Contato</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-background/70">
                <li><Link href="#" className="hover:text-background transition-colors">Termos de uso</Link></li>
                <li><Link href="#" className="hover:text-background transition-colors">Privacidade</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm text-background/70">
            © 2025 ReMy. Construindo um futuro mais sustentável juntos.
          </div>
        </div>
      </footer>
    </div>
  );
}


