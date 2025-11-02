import { Navbar } from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Camera, Leaf, TrendingUp } from "lucide-react";

const Vender = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="bg-gradient-to-b from-success-light to-background py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-sm font-medium text-success mb-4">
              <Leaf className="h-4 w-4" />
              Venda consciente
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground my-4">
              Publique seu produto
            </h1>
            <p className="text-lg text-muted-foreground">
              Dê uma nova vida aos seus itens e ajude a construir um futuro mais sustentável
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-xl border border-border p-6 md:p-8">
              <form className="space-y-6">
                <div>
                  <Label htmlFor="title" className="text-base font-semibold">
                    Título do anúncio
                  </Label>
                  <Input
                    id="title"
                    placeholder="Ex: iPhone 12 Pro 128GB Azul"
                    className="mt-2"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Seja claro e descritivo para atrair mais compradores
                  </p>
                </div>

                <div>
                  <Label htmlFor="category" className="text-base font-semibold">
                    Categoria
                  </Label>
                  <select
                    id="category"
                    className="w-full mt-2 h-11 rounded-lg border border-input bg-background px-3 text-sm"
                  >
                    <option value="">Selecione uma categoria</option>
                    <option value="eletronicos">Eletrônicos</option>
                    <option value="moda">Moda</option>
                    <option value="ferramentas">Ferramentas</option>
                    <option value="livros">Livros</option>
                    <option value="casa">Casa</option>
                    <option value="esportes">Esportes</option>
                  </select>
                </div>

                <div>
                  <Label htmlFor="description" className="text-base font-semibold">
                    Descrição
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Descreva o estado do produto, detalhes importantes, motivo da venda..."
                    className="mt-2 min-h-32"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="price" className="text-base font-semibold">
                      Preço
                    </Label>
                    <Input
                      id="price"
                      type="text"
                      placeholder="R$ 0,00"
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="condition" className="text-base font-semibold">
                      Estado
                    </Label>
                    <select
                      id="condition"
                      className="w-full mt-2 h-11 rounded-lg border border-input bg-background px-3 text-sm"
                    >
                      <option value="">Selecione o estado</option>
                      <option value="novo">Novo</option>
                      <option value="seminovo">Seminovo</option>
                      <option value="usado">Usado</option>
                    </select>
                  </div>
                </div>

                <div>
                  <Label className="text-base font-semibold mb-2 block">
                    Fotos do produto
                  </Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                      <button
                        key={i}
                        type="button"
                        className="aspect-square rounded-lg border-2 border-dashed border-border hover:border-accent bg-muted/50 hover:bg-muted flex flex-col items-center justify-center gap-2 transition-colors"
                      >
                        <Camera className="h-6 w-6 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">Adicionar</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    Adicione até 8 fotos. A primeira será a capa do anúncio.
                  </p>
                </div>

                <div className="py-4">
                  <Button type="submit" size="lg" className="w-full sm:w-auto text-white bg-accent">
                    Publicar anúncio
                  </Button>
                </div>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-success-light rounded-xl border border-success/20 p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-success/10">
                  <Leaf className="h-5 w-5 text-success" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Impacto sustentável
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Ao vender produtos usados, você evita desperdício e reduz a pegada de carbono.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-accent/10">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">
                    Dicas para vender mais rápido
                  </h3>
                </div>
              </div>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Use fotos claras e bem iluminadas</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Seja honesto sobre o estado do produto</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Responda rapidamente às mensagens</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-accent mt-0.5">•</span>
                  <span>Defina um preço justo e competitivo</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Vender;
