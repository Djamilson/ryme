import { Bike, Book, Home, Shirt, Smartphone, Wrench } from "lucide-react";
import Link from "next/link";

const categories = [
  { name: "Eletrônicos", icon: Smartphone, color: "bg-blue-500/10 text-blue-600" },
  { name: "Moda", icon: Shirt, color: "bg-pink-500/10 text-pink-600" },
  { name: "Ferramentas", icon: Wrench, color: "bg-orange-500/10 text-orange-600" },
  { name: "Livros", icon: Book, color: "bg-green-500/10 text-green-600" },
  { name: "Casa", icon: Home, color: "bg-purple-500/10 text-purple-600" },
  { name: "Esportes", icon: Bike, color: "bg-red-500/10 text-red-600" },
];

export const CategoryGrid = () => {
  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
            Explore por categoria
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Encontre exatamente o que procura navegando pelas nossas categorias mais populares
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <Link
              key={category.name}
              href={`/comprar?category=${category.name.toLowerCase()}`}
              className="group"
            >
              <div className="flex flex-col items-center gap-3 p-6 rounded-xl bg-card border border-border hover:border-accent hover:shadow-md transition-all duration-200">
                <div className={`p-4 rounded-lg ${category.color} group-hover:scale-110 transition-transform`}>
                  <category.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-foreground text-center">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
