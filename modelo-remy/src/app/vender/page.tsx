"use client"

import { useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Navbar } from "@/components/Navbar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Leaf, Upload, CheckCircle } from "lucide-react"
import { toast } from "sonner"

const sustainabilityTips = [
  {
    icon: "🌱",
    title: "Economia Circular",
    description: "Ao vender seus itens usados, você está contribuindo para uma economia circular e reduzindo o desperdício."
  },
  {
    icon: "♻️",
    title: "Reutilização",
    description: "Permita que outros aproveitem itens que você não usa mais, dando uma segunda vida aos produtos."
  },
  {
    icon: "🌍",
    title: "Impacto Ambiental",
    description: "Cada produto reutilizado reduz a necessidade de produção de novos itens, economizando recursos naturais."
  }
]

export default function VenderPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    categoryId: "",
    condition: "",
    location: "",
    images: [] as string[]
  })

  if (status === "loading") {
    return <div>Carregando...</div>
  }

  if (!session) {
    router.push("/auth/signin?callbackUrl=/vender")
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await fetch("/api/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: formData.price ? parseFloat(formData.price) : null,
        }),
      })

      if (!response.ok) throw new Error("Erro ao criar anúncio")

      toast.success("Anúncio publicado com sucesso!")
      router.push("/minhas-vendas")
    } catch (error) {
      toast.error("Erro ao publicar anúncio. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <div className="bg-gradient-to-b from-success-light to-background py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Publique seu anúncio
          </h1>
          <p className="text-lg text-muted-foreground">
            Transforme seus itens usados em oportunidade e contribua para a economia circular
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Informações do produto</CardTitle>
                <CardDescription>Preencha os dados do seu produto</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título do anúncio *</Label>
                    <Input
                      id="title"
                      placeholder="Ex: iPhone 12 Pro 128GB"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição *</Label>
                    <Textarea
                      id="description"
                      placeholder="Descreva seu produto em detalhes..."
                      rows={6}
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Preço (R$)</Label>
                      <Input
                        id="price"
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      />
                      <p className="text-xs text-muted-foreground">
                        Deixe vazio para negociar
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="condition">Condição *</Label>
                      <Select
                        value={formData.condition}
                        onValueChange={(value) => setFormData({ ...formData, condition: value })}
                        required
                      >
                        <SelectTrigger id="condition">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NOVO">Novo</SelectItem>
                          <SelectItem value="SEMI_NOVO">Semi-novo</SelectItem>
                          <SelectItem value="USADO">Usado</SelectItem>
                          <SelectItem value="USADO_COM_DEFEITO">Usado com defeito</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="categoryId">Categoria *</Label>
                      <Select
                        value={formData.categoryId}
                        onValueChange={(value) => setFormData({ ...formData, categoryId: value })}
                        required
                      >
                        <SelectTrigger id="categoryId">
                          <SelectValue placeholder="Selecione" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="1">Eletrônicos</SelectItem>
                          <SelectItem value="2">Moda</SelectItem>
                          <SelectItem value="3">Ferramentas</SelectItem>
                          <SelectItem value="4">Livros</SelectItem>
                          <SelectItem value="5">Casa</SelectItem>
                          <SelectItem value="6">Esportes</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="location">Localização *</Label>
                      <Input
                        id="location"
                        placeholder="Ex: São Paulo, SP"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Fotos do produto *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                      <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-2">
                        Arraste e solte imagens aqui ou clique para selecionar
                      </p>
                      <Button type="button" variant="outline" size="sm">
                        Selecionar imagens
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Adicione até 10 fotos do produto
                    </p>
                  </div>

                  <Button type="submit" size="lg" className="w-full" disabled={loading}>
                    {loading ? "Publicando..." : "Publicar anúncio"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <Leaf className="h-5 w-5 text-success" />
                  <CardTitle>Dicas de sustentabilidade</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {sustainabilityTips.map((tip, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{tip.icon}</span>
                      <h3 className="font-semibold text-sm">{tip.title}</h3>
                    </div>
                    <p className="text-xs text-muted-foreground">{tip.description}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Boas práticas</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    Seja honesto sobre o estado do produto
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    Tire fotos de qualidade e em boa iluminação
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-4 w-4 text-success mt-0.5" />
                  <p className="text-sm text-muted-foreground">
                    Responda rapidamente às mensagens dos compradores
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}


