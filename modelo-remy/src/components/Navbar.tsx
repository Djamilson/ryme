"use client"

import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Heart, ShoppingBag, User } from "lucide-react";
import { signIn, signOut, useSession } from "next-auth/react";
import Link from "next/link";

export const Navbar = () => {
  const { data: session } = useSession();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
              <Heart className="h-5 w-5 text-white" fill="currentColor" />
            </div>
            <span className="text-xl font-bold text-foreground">ReMy</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/comprar" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Comprar
            </Link>
            <Link href="/vender" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Vender
            </Link>
            <Link href="/trocar" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Trocar
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="hidden md:flex">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            {session ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="gap-2">
                    <User className="h-4 w-4" />
                    {session.user?.name || "Conta"}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <Link href="/perfil">
                    <DropdownMenuItem>Meu Perfil</DropdownMenuItem>
                  </Link>
                  <Link href="/minhas-vendas">
                    <DropdownMenuItem>Minhas Vendas</DropdownMenuItem>
                  </Link>
                  <Link href="/minhas-trocas">
                    <DropdownMenuItem>Minhas Trocas</DropdownMenuItem>
                  </Link>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut()}>
                    Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button variant="outline" size="sm" onClick={() => signIn()}>
                <User className="h-4 w-4 mr-2" />
                Entrar
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
